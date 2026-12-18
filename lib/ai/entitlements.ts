import type { UserType } from "@/app/(auth)/auth";

type Entitlements = {
  maxMessagesPerHour: number;
};

/**
 * Usage allowances.
 * - Guests: limited to prevent abuse.
 * - Registered users: comfortable free-tier allowance.
 * Designed so future paid tiers can be added without rewriting the system.
 */
export const entitlementsByUserType: Record<UserType, Entitlements> = {
  guest: {
    maxMessagesPerHour: 20,
  },
  regular: {
    maxMessagesPerHour: 100,
  },
};