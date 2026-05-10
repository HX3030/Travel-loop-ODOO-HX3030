'use server';

import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

// ---- Validation Schemas ----
const RegisterSchema = z.object({
  firstName:      z.string().min(1, "First name is required"),
  lastName:       z.string().min(1, "Last name is required"),
  email:          z.string().email("Invalid email address"),
  phone:          z.string().optional(),
  city:           z.string().optional(),
  country:        z.string().optional(),
  additionalInfo: z.string().optional(),
  password:       z.string().min(6, "Password must be at least 6 characters"),
});

const LoginSchema = z.object({
  email:    z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

// ---- Register Action ----
export async function registerUser(formData: FormData) {
  try {
    const raw = {
      firstName:      formData.get('firstName'),
      lastName:       formData.get('lastName'),
      email:          formData.get('email'),
      phone:          formData.get('phone') || undefined,
      city:           formData.get('city') || undefined,
      country:        formData.get('country') || undefined,
      additionalInfo: formData.get('additionalInfo') || undefined,
      password:       formData.get('password'),
    };

    const data = RegisterSchema.parse(raw);

    // Check if user already exists
    const existing = await prisma.user.findUnique({ where: { email: data.email } });
    if (existing) {
      return { error: 'An account with this email already exists.' };
    }

    // Simple hash for hackathon (in production use bcrypt)
    const passwordHash = Buffer.from(data.password).toString('base64');

    const user = await prisma.user.create({
      data: {
        firstName:      data.firstName,
        lastName:       data.lastName,
        email:          data.email,
        phone:          data.phone,
        city:           data.city,
        country:        data.country,
        additionalInfo: data.additionalInfo,
        passwordHash,
      }
    });

    // Set session cookie
    const cookieStore = await cookies();
    cookieStore.set('traveloop_user', user.id, { httpOnly: true, maxAge: 60 * 60 * 24 * 7 });

  } catch (err) {
    if (err instanceof z.ZodError) {
      return { error: err.errors[0].message };
    }
    return { error: 'Registration failed. Please try again.' };
  }

  redirect('/');
}

// ---- Login Action ----
export async function loginUser(formData: FormData) {
  try {
    const raw = {
      email:    formData.get('email'),
      password: formData.get('password'),
    };

    const data = LoginSchema.parse(raw);
    const passwordHash = Buffer.from(data.password).toString('base64');

    const user = await prisma.user.findUnique({ where: { email: data.email } });

    if (!user || user.passwordHash !== passwordHash) {
      return { error: 'Invalid email or password.' };
    }

    // Set session cookie
    const cookieStore = await cookies();
    cookieStore.set('traveloop_user', user.id, { httpOnly: true, maxAge: 60 * 60 * 24 * 7 });

  } catch (err) {
    if (err instanceof z.ZodError) {
      return { error: err.errors[0].message };
    }
    return { error: 'Login failed. Please try again.' };
  }

  redirect('/');
}

// ---- Logout Action ----
export async function logoutUser() {
  const cookieStore = await cookies();
  cookieStore.delete('traveloop_user');
  redirect('/login');
}

// ---- Get Current User ----
export async function getCurrentUser() {
  const cookieStore = await cookies();
  const userId = cookieStore.get('traveloop_user')?.value;
  if (!userId) return null;
  return prisma.user.findUnique({ where: { id: userId } });
}
