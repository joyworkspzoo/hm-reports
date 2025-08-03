// app/api/login/route.ts

// ● wymuszamy środowisko Node.js (dostęp do modułu 'crypto')
export const runtime = 'nodejs';

import { NextRequest, NextResponse } from 'next/server';
import { timingSafeEqual } from 'crypto';
import jwt from 'jsonwebtoken';
import { PLAINTEXT_PASSWORD } from '@/data/user';
import { TextEncoder } from 'util';

const JWT_SECRET = process.env.JWT_SECRET!;

export async function POST(req: NextRequest) {
  const { password } = await req.json();

  // enkodujemy oba hasła do Uint8Array
  const encoder = new TextEncoder();
  const inputBuffer = encoder.encode(password);
  const storedBuffer = encoder.encode(PLAINTEXT_PASSWORD);

  // porównujemy długości (wcześniej unikamy błędu)
  if (inputBuffer.length !== storedBuffer.length) {
    return NextResponse.json({ error: 'Niepoprawne dane' }, { status: 401 });
  }

  // constant-time compare
  const isValid = timingSafeEqual(inputBuffer, storedBuffer);
  if (!isValid) {
    return NextResponse.json({ error: 'Niepoprawne dane' }, { status: 401 });
  }

  // generujemy JWT i zapisujemy w ciasteczku
  const token = jwt.sign({ authenticated: true }, JWT_SECRET, { expiresIn: '1h' });
  const res = NextResponse.json({ success: true });
  res.cookies.set('token', token, {
    httpOnly: true,
    path: '/',
    maxAge: 60 * 60, // 1h
  });
  return res;
}
