import { z } from 'zod';

export const nameSchema = z
  .string()
  .trim()
  .min(2, 'Please enter your full name')
  .max(60, 'Name looks too long')
  .regex(/^[\p{L}][\p{L}\s.'’-]*$/u, 'Please enter a valid name');

export const indianMobileSchema = z
  .string()
  .trim()
  .regex(/^(\+91[\s-]?)?[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number');

export const optionalEmailSchema = z
  .string()
  .trim()
  .refine((value) => value === '' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value), 'Enter a valid email address')
  .optional();

export const requiredEmailSchema = z
  .string()
  .trim()
  .min(1, 'Please enter your email address')
  .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, 'Enter a valid email address');

export function futureDateSchema(message = 'Please choose a future date') {
  return z
    .string()
    .min(1, 'Please choose a date')
    .refine((value) => {
      const chosen = new Date(`${value}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return chosen >= today;
    }, message);
}

export function todayISODate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
