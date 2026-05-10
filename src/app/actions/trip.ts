'use server';

import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

// Robust input validation schema for planning new trip (Screen 4)
const TripSchema = z.object({
  place: z.string().min(2, "Place must be at least 2 characters long"),
  startDate: z.string().refine((date) => !isNaN(Date.parse(date)), { message: "Invalid start date" }),
  endDate: z.string().refine((date) => !isNaN(Date.parse(date)), { message: "Invalid end date" }),
});

export async function createTrip(formData: FormData) {
  try {
    const validatedData = TripSchema.parse({
      place: formData.get('place'),
      startDate: formData.get('startDate'),
      endDate: formData.get('endDate'),
    });

    if (new Date(validatedData.startDate) > new Date(validatedData.endDate)) {
      return { error: "Start date must be before end date." };
    }

    let user = await prisma.user.findFirst();
    if (!user) {
      user = await prisma.user.create({
        data: {
          firstName: "Mock",
          lastName: "User",
          email: "mock@traveloop.com",
          passwordHash: "mock"
        }
      });
    }

    const trip = await prisma.trip.create({
      data: {
        userId: user.id,
        place: validatedData.place,
        startDate: new Date(validatedData.startDate),
        endDate: new Date(validatedData.endDate),
      }
    });

    revalidatePath('/trips');
    return { success: true, tripId: trip.id };

  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: error.errors[0].message };
    }
    return { error: "Failed to create trip." };
  }
}

export async function getUserTrips() {
  try {
    const user = await prisma.user.findFirst();
    if (!user) return [];

    const trips = await prisma.trip.findMany({
      where: { userId: user.id },
      orderBy: { startDate: 'asc' },
    });
    return trips;
  } catch (error) {
    return [];
  }
}
