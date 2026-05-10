'use server';

import { cookies } from 'next/headers';
import { z } from 'zod';
import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2/promise';

// ---------- Schemas ----------
const RegisterSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const LoginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(1, 'Password is required'),
});

// ---------- Helpers ----------
function hashPassword(password: string): string {
  return Buffer.from(password).toString('base64');
}

function verifyPassword(password: string, hash: string): boolean {
  return Buffer.from(password).toString('base64') === hash;
}

// ---------- Actions ----------
export async function registerUser(formData: FormData) {
  const raw = {
    firstName: formData.get('firstName') as string,
    lastName: formData.get('lastName') as string,
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  };

  const parsed = RegisterSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.errors[0].message };
  }

  const { firstName, lastName, email, password } = parsed.data;

  try {
    // Check if email already exists
    const [existing] = await pool.execute<RowDataPacket[]>(
      'SELECT id FROM User WHERE email = ?',
      [email]
    );
    if ((existing as RowDataPacket[]).length > 0) {
      return { error: 'An account with this email already exists.' };
    }

    const id = crypto.randomUUID();
    const passwordHash = hashPassword(password);

    await pool.execute(
      'INSERT INTO User (id, firstName, lastName, email, passwordHash, role, createdAt) VALUES (?, ?, ?, ?, ?, ?, NOW())',
      [id, firstName, lastName, email, passwordHash, 'USER']
    );

    // Set session cookie
    const cookieStore = await cookies();
    cookieStore.set('traveloop_user', JSON.stringify({ id, firstName, lastName, email, role: 'USER' }), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });

    return { success: true };
  } catch (e) {
    console.error('[registerUser]', e);
    return { error: 'Registration failed. Please try again.' };
  }
}

export async function loginUser(formData: FormData) {
  const raw = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  };

  const parsed = LoginSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.errors[0].message };
  }

  const { email, password } = parsed.data;

  try {
    const [rows] = await pool.execute<RowDataPacket[]>(
      'SELECT id, firstName, lastName, email, passwordHash, role FROM User WHERE email = ?',
      [email]
    );

    const users = rows as RowDataPacket[];
    if (users.length === 0) {
      return { error: 'No account found with this email.' };
    }

    const user = users[0];
    if (!verifyPassword(password, user.passwordHash as string)) {
      return { error: 'Incorrect password.' };
    }

    const cookieStore = await cookies();
    cookieStore.set('traveloop_user', JSON.stringify({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
    }), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });

    return { success: true };
  } catch (e) {
    console.error('[loginUser]', e);
    return { error: 'Login failed. Please try again.' };
  }
}

export async function logoutUser() {
  const cookieStore = await cookies();
  cookieStore.delete('traveloop_user');
  return { success: true };
}

export async function getUser() {
  try {
    const cookieStore = await cookies();
    const cookie = cookieStore.get('traveloop_user');
    if (!cookie?.value) return null;
    return JSON.parse(cookie.value) as {
      id: string;
      firstName: string;
      lastName: string;
      email: string;
      role: string;
    };
  } catch {
    return null;
  }
}
