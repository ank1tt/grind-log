import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const token = req.headers.get('Authorization')?.split(' ')[1];
    if (!token) return NextResponse.json({ error: 'No token provided' }, { status: 401 });

    const { data: user, error: userError } = await supabase.auth.getUser(token);
    if (userError || !user.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { problemId, description, difficulty, url, topics, userTags } = await req.json();

    // Update shared problem fields
    const { error: problemError } = await supabase
      .from('problems')
      .update({
        problem_id: problemId,
        description,
        difficulty,
        url: url || null,
        topics: topics || [],
      })
      .eq('id', id);

    if (problemError) return NextResponse.json({ error: problemError.message }, { status: 400 });

    // Update user-specific tags
    const { error: tagsError } = await supabase
      .from('user_problems')
      .update({ user_tags: userTags || [] })
      .eq('problem_id', id)
      .eq('user_id', user.user.id);

    if (tagsError) return NextResponse.json({ error: tagsError.message }, { status: 400 });

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
