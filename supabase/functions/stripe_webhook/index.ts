import { serve } from 'std/server';
import Stripe from 'stripe';
import { supabase } from '../../../lib/supabase';

const stripeSecretKey = Deno.env.get('STRIPE_SECRET_KEY')!;
const stripeWebhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET')!;

if (!stripeSecretKey || !stripeWebhookSecret) {
  throw new Error('Stripe API key or webhook secret not configured');
}

const stripe = new Stripe(stripeSecretKey, { apiVersion: '2022-11-15' });

serve(async (req) => {
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }
  const buf = await req.arrayBuffer();
  const body = new Uint8Array(buf);
  const signature = req.headers.get('stripe-signature') || '';

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, stripeWebhookSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return new Response('Webhook signature verification failed', { status: 400 });
  }

  try {
    if (
      event.type === 'customer.subscription.created' ||
      event.type === 'customer.subscription.updated' ||
      event.type === 'customer.subscription.deleted'
    ) {
      const subscription = event.data.object as Stripe.Subscription;

      // Upsert subscription in Supabase
      const upsertData = {
        subscription_id: subscription.id,
        customer_id: subscription.customer as string,
        status: subscription.status,
        current_period_end: new Date(subscription.current_period_end * 1000),
        price_id: subscription.items.data[0]?.price.id,
        cancel_at_period_end: subscription.cancel_at_period_end || false,
        updated_at: new Date(),
      };

      // Get user_id from stripe_customers table by matching customer_id
      const { data: customerData, error: customerError } = await supabase
        .from('stripe_customers')
        .select('user_id')
        .eq('customer_id', subscription.customer as string)
        .single();

      if (customerError || !customerData) {
        console.error('User not found for customer ID:', subscription.customer);
      } else {
        upsertData['user_id'] = customerData.user_id;
      }

      const { error: upsertError } = await supabase
        .from('stripe_subscriptions')
        .upsert(upsertData, { onConflict: 'subscription_id' });

      if (upsertError) {
        console.error('Failed to upsert subscription:', upsertError.message);
      } else {
        console.log(`Subscription ${subscription.id} upserted successfully.`);
      }
    }

    // Optionally log webhook event for audit
    await supabase
      .from('stripe_webhook_events')
      .insert([
        {
          id: event.id,
          type: event.type,
          raw: JSON.stringify(event.data.object),
          received_at: new Date(),
        },
      ]);

    return new Response('Webhook processed successfully', { status: 200 });
  } catch (err) {
    console.error('Error processing webhook event:', err.message || err);
    return new Response('Webhook processing error', { status: 500 });
  }
});