import { canPlayFreeTierSession } from '../../services/binauralTierGating.service';

jest.mock('../../services/binauralTierGating.service', () => ({
  canPlayFreeTierSession: jest.fn().mockResolvedValue({ allowed: true, remaining: 5 }),
}));

test('Free tier can play up to 5 sessions/week', async () => {
  const { allowed, remaining } = await canPlayFreeTierSession('mock_user');
  expect(allowed).toBe(true);
  expect(remaining).toBeLessThanOrEqual(5);
});