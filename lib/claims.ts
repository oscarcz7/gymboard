'use client';
import { auth } from './firebase';

export type Claims = { orgId?: string; role?: string; branchIds?: string[] };

export async function getClaims(): Promise<Claims | null> {
  const user = auth.currentUser;
  if (!user) return null;
  const token = await user.getIdTokenResult(true);
  return token.claims as Claims;
}

// Fallback a DEMO vars para desarrollo local sin claims
export function demoScope() {
  return {
    orgId: process.env.NEXT_PUBLIC_DEMO_ORG_ID ?? 'ORG_DEMO',
    branchId: process.env.NEXT_PUBLIC_DEMO_BRANCH_ID ?? 'BR_DEMO',
  };
}