'use server';

import { cookies } from 'next/headers';
import { z } from 'zod';
import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2/promise';

const TripSchema = z.object({
  place: z.string().min(1, 'Please enter a destination'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
});

function getSession() {
  return cookies().then(async (store) => {
    const c = store.get('traveloop_user');
    if (!c?.value) return null;
    try { return JSON.parse(c.value) as { id: string }; }
    catch { return null; }
  });
}

export async function createTrip(formData: FormData) {
  const user = await getSession();
  if (!user) return { error: 'You must be signed in to create a trip.' };

  const raw = {
    place: formData.get('place') as string,
    startDate: formData.get('startDate') as string,
    endDate: formData.get('endDate') as string,
  };

  const parsed = TripSchema.safeParse(raw);
  if (!parsed.success) return { error: parsed.data };

  const { place, startDate, endDate } = parsed.data;

  try {
    const id = crypto.randomUUID();
    await pool.execute(
      'INSERT INTO Trip (id, userId, place, startDate, endDate, createdAt) VALUES (?, ?, ?, ?, ?, NOW())',
      [id, user.id, place, new Date(startDate), new Date(endDate)]
    );
    return { success: true, tripId: id };
  } catch (e) {
    console.error('[createTrip]', e);
    return { error: 'Failed to create trip. Please try again.' };
  }
}

export async function getTrips() {
  const user = await getSession();
  if (!user) return [];

  try {
    const [rows] = await pool.execute<RowDataPacket[]>(
      'SELECT id, place, startDate, endDate, createdAt FROM Trip WHERE userId = ? ORDER BY createdAt DESC',
      [user.id]
    );
    return rows as { id: string; place: string; startDate: Date; endDate: Date; createdAt: Date }[];
  } catch (e) {
    console.error('[getTrips]', e);
    return [];
  }
}

export async function togglePackingItem(itemId: string, isPacked: boolean) {
  try {
    await pool.execute(
      'UPDATE PackingItem SET isPacked = ? WHERE id = ?',
      [isPacked ? 1 : 0, itemId]
    );
    return { success: true };
  } catch (e) {
    console.error('[togglePackingItem]', e);
    return { error: 'Failed to update item.' };
  }
}
