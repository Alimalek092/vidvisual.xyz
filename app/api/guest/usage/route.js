import { NextResponse } from 'next/server';
import { getUser, getProfile, getUserCredits } from '@/lib/supabaseAdmin';
import { getPlan } from '@/lib/plans';
import {
  getDeviceFingerprint,
  getGuestUsageReadOnly,
  getMondayResetInfo,
  weeklyUsageSinceMonday,
} from '@/lib/guestAuth';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const resetInfo = getMondayResetInfo();
    const user = await getUser(request);

    if (user) {
      const profile = await getProfile(user);
      const plan = getPlan(profile.plan);
      const used = await weeklyUsageSinceMonday(user.id);
      const credits = getUserCredits(user, profile);
      return NextResponse.json({
        isGuest: false,
        used,
        limit: plan.weekly,
        remaining: Math.max(0, plan.weekly - used),
        credits,
        resetInfo,
      });
    }

    const deviceFingerprint = getDeviceFingerprint(request);
    const headerGuestId = request.headers.get('x-guest-id');
    const cookieGuestId = request.cookies.get('vv_guest_id')?.value;
    const clientGuestId = headerGuestId || cookieGuestId;

    const usage = await getGuestUsageReadOnly(clientGuestId, deviceFingerprint);
    return NextResponse.json({
      isGuest: true,
      used: usage.used,
      limit: usage.limit,
      remaining: usage.remaining,
      credits: 0,
      resetInfo,
    });
  } catch (err) {
    console.error('[Guest Usage Route] Error:', err?.message || err);
    return NextResponse.json({ isGuest: true, used: 0, limit: 3, remaining: 3, credits: 0 });
  }
}
