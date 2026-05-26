import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function registerUser(data: { email: string; password: string; [key: string]: unknown }) {
  const { email, password, ...metadata } = data;

  const { data: result, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: metadata,
    },
  });

  if (error) {
    return { error: error.message };
  }

  return {
    user: result.user,
    session: result.session,
  };
}

async function loginUser(data: { email: string; password: string }) {
  const { email, password } = data;

  const { data: result, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  return {
    user: result.user,
    session: result.session,
  };
}

async function validateToken(token: string) {
  const { data, error } = await supabase.auth.getUser(token);

  if (error) {
    return false;
  }

  return !!data.user;
}

export async function POST(req: Request) {
  const { action, ...data } = await req.json();

  if (action === 'register') {
    const user = await registerUser(data);
    return NextResponse.json(user, { status: user.error ? 400 : 200 });
  } else if (action === 'login') {
    const user = await loginUser(data);
    return NextResponse.json(user, { status: user.error ? 400 : 200 });
  } else {
    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }
}

export async function GET(req: Request) {
  const token = req.headers.get('Authorization')?.split(' ')[1];
  if (!token) {
    return NextResponse.json({ error: 'No token provided' }, { status: 401 });
  }

  const valid = await validateToken(token);
  return NextResponse.json({ valid });
}