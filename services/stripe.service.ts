/**
 * StripeService manages Stripe customer creation, subscription handling,
 * webhook event processing, and feature usage tracking.
 */

import Stripe from 'stripe';
import { supabase } from '../lib/supabase';
import { Database } from '../types/database';

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
if (!stripeSecretKey) {
  throw new Error('Missing STRIPE_SECRET_KEY environment variable');
}
const stripe = new Stripe(stripeSecretKey, { apiVersion: '2022-11-15' });

// Define constants/example price IDs (could be moved to separate constants file)
export const PRICE_IDS = {
  PREMIUM_MONTHLY: 'price_1IXxxxyourpriceidmonthly',
};

// Usage types - example
export const FEATURE_USAGE_TYPES = {
  HABIT_CREATE: 'habit_create',
  BINAURAL_SESSION: 'binaural_session',
};

export class StripeService {
  /**
   * Create a Stripe Customer linked to user ID and email.
   * @param userId string Supabase user ID
   * @param email string user email
   * @returns Stripe Customer object or throws Error
   */
  static async createCustomer(userId: string, email: string) {
    try {
      // Check if customer already exists in Supabase
      const { data: existing, error: existingError } = await supabase
        .from<Database['public']['Tables']['stripe_customers']['Row']>('stripe_customers')
        .select('*')
        .eq('user_id', userId)
        .single();
      if (existing) {
        return existing; // Customer already exists
      }

      const customer = await stripe.customers.create({
        email,
        metadata: { supabase_user_id: userId },
      });
      // Insert into Supabase table
      const { error: insertError } = await supabase
        .from('stripe_customers')
        .insert([{ user_id: userId, customer_id: customer.id, email }]);

      if (insertError) {
        throw new Error(`Supabase insert error creating stripe customer: ${insertError.message}`);
      }
      return customer;
    } catch (error: any) {
      console.error('Error in createCustomer:', error.message || error);
      throw error;
    }
  }

  /**
   * Subscribe a user to a specific Stripe price.
   * @param userId Supabase user ID
   * @param priceId Stripe Price ID to subscribe to
   * @returns Stripe Subscription object or throws Error
   */
  static async subscribe(userId: string, priceId: string) {
    try {
      // Get customer ID from Supabase
      const { data: customerRecord, error: custError } = await supabase
        .from('stripe_customers')
        .select('customer_id')
        .eq('user_id', userId)
        .single();

      if (custError || !customerRecord?.customer_id) {
        throw new Error(`Stripe customer not found for userId ${userId}`);
      }

      // Create subscription in Stripe
      const subscription = await stripe.subscriptions.create({
        customer: customerRecord.customer_id,
        items: [{ price: priceId }],
        expand: ['latest_invoice.payment_intent'],
        metadata: {
          supabase_user_id: userId,
        },
      });

      // Update Supabase stripe_subscriptions table
      const { error: supaError } = await supabase
        .from('stripe_subscriptions')
        .upsert(
          [{
            user_id: userId,
            customer_id: customerRecord.customer_id,
            subscription_id: subscription.id,
            status: subscription.status,
            current_period_end: new Date(subscription.current_period_end * 1000),
            price_id: priceId,
            cancel_at_period_end: subscription.cancel_at_period_end || false,
            updated_at: new Date(),
          }],
          { onConflict: 'subscription_id' }
        );

      if (supaError) {
        throw new Error(`Supabase upsert error on subscription: ${supaError.message}`);
      }

      return subscription;
    } catch (error: any) {
      console.error('Error in subscribe:', error.message || error);
      throw error;
    }
  }

  /**
   * Cancel a user's subscription at period end.
   * @param userId Supabase user ID
   * @returns Stripe Subscription canceled or error thrown
   */
  static async cancelSubscription(userId: string) {
    try {
      const { data: subscriptionRecord, error: subError } = await supabase
        .from('stripe_subscriptions')
        .select('subscription_id')
        .eq('user_id', userId)
        .single();

      if (subError || !subscriptionRecord?.subscription_id) {
        throw new Error(`No active subscription found for userId ${userId}`);
      }

      const canceledSubscription = await stripe.subscriptions.update(subscriptionRecord.subscription_id, {
        cancel_at_period_end: true,
      });

      // Update Supabase record to reflect cancellation at period end
      const { error: updateError } = await supabase
        .from('stripe_subscriptions')
        .update({ cancel_at_period_end: true, updated_at: new Date() })
        .eq('subscription_id', subscriptionRecord.subscription_id);

      if (updateError) {
        throw new Error(`Failed to update subscription cancel status in Supabase: ${updateError.message}`);
      }

      return canceledSubscription;
    } catch (error: any) {
      console.error('Error in cancelSubscription:', error.message || error);
      throw error;
    }
  }

  /**
   * Get subscription status for user.
   * @param userId Supabase user ID
   * @returns Subscription status string or null if not found
   */
  static async getSubscriptionStatus(userId: string) {
    try {
      const { data, error } = await supabase
        .from('stripe_subscriptions')
        .select('status')
        .eq('user_id', userId)
        .single();

      if (error) {
        console.warn(`Could not get subscription status for userId ${userId}: ${error.message}`);
        return null;
      }

      return data?.status ?? null;
    } catch (error: any) {
      console.error('Error in getSubscriptionStatus:', error.message || error);
      throw error;
    }
  }

  /**
   * Handles incoming Stripe webhook event.
   * Validates event signature, processes subscription events, updates Supabase.
   * @param req Express request object or similar containing raw body and headers
   * @returns void or throws Error
   */
  static async handleWebhook(event: Stripe.Event, signature: string, secret: string) {
    try {
      // Verify signature
      let verifiedEvent;
      try {
        verifiedEvent = stripe.webhooks.constructEvent(event as any, signature, secret);
      } catch (err: any) {
        console.error(`Webhook signature verification failed: ${err.message}`);
        throw new Error('Webhook signature verification failed');
      }

      const ev = verifiedEvent as Stripe.Event;
      switch (ev.type) {
        case 'customer.created':
          // Handle customer creation logic if needed
          break;
        case 'customer.subscription.created':
        case 'customer.subscription.updated':
        case 'customer.subscription.deleted': {
          const subscription = ev.data.object as Stripe.Subscription;
          // Sync subscription to Supabase
          await supabase.from('stripe_subscriptions').upsert({
            subscription_id: subscription.id,
            customer_id: subscription.customer as string,
            status: subscription.status,
            current_period_end: new Date(subscription.current_period_end * 1000),
            price_id: subscription.items.data[0]?.price.id,
            cancel_at_period_end: subscription.cancel_at_period_end,
            updated_at: new Date(),
            // user_id: Could be resolved via metadata or by joining stripe_customers table
          }, { onConflict: 'subscription_id' });
          break;
        }
        default:
          console.log(`Unhandled Stripe event type: ${ev.type}`);
      }
    } catch (error: any) {
      console.error(`Error handling Stripe webhook: ${error.message || error}`);
      throw error;
    }
  }

  /**
   * Record usage of a premium feature for user.
   * @param userId Supabase user ID
   * @param feature string feature name
   * @param usageType string usage type (increment, fixed, etc.)
   */
  static async recordFeatureUsage(userId: string, feature: string, usageType: string) {
    try {
      const { error } = await supabase
        .from('feature_usage_tracking')
        .insert([{ user_id: userId, feature, usage_type: usageType, usage_timestamp: new Date() }]);
      if (error) {
        throw new Error(`Failed to record feature usage: ${error.message}`);
      }
    } catch (error: any) {
      console.error('Error in recordFeatureUsage:', error.message || error);
      throw error;
    }
  }
}

export default StripeService;