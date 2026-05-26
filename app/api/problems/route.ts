import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(req: Request) {
  try {
    const token = req.headers.get('Authorization')?.split(' ')[1];
    if (!token) {
      return NextResponse.json({ error: 'No token provided' }, { status: 401 });
    }

    const { data: user, error: userError } = await supabase.auth.getUser(token);
    if (userError || !user.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get all problems with user's custom tags
    const { data, error } = await supabase
      .from('problems')
      .select(`
        *,
        user_problems(user_tags, solved) 
      `)
      .eq('user_problems.user_id', user.user.id)
      .order('created_at', { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const token = req.headers.get('Authorization')?.split(' ')[1];
    if (!token) {
      return NextResponse.json({ error: 'No token provided' }, { status: 401 });
    }

    const { data: user, error: userError } = await supabase.auth.getUser(token);
    if (userError || !user.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { problemId, description, difficulty, url, topics, userTags } = await req.json();

    if (!problemId || !description) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    // Check if problem already exists
    let problemData;
    const { data: existingProblem } = await supabase
      .from('problems')
      .select('id')
      .eq('problem_id', problemId)
      .single();

    if (existingProblem) {
      problemData = existingProblem;
    } else {
      // Create new problem (shared)
      const { data: newProblem, error: problemError } = await supabase
        .from('problems')
        .insert([{
          problem_id: problemId,
          description,
          difficulty: difficulty || 'Medium',
          url: url || null,
          topics: topics || []
        }])
        .select()
        .single();

      if (problemError) {
        return NextResponse.json({ error: problemError.message }, { status: 400 });
      }

      problemData = newProblem;
    }

    // Link user to problem with user-specific tags
    const { data: userProblem, error: linkError } = await supabase
      .from('user_problems')
      .insert([{
        user_id: user.user.id,
        problem_id: problemData.id,
        user_tags: userTags || [],
        solved: true
      }])
      .select();

    if (linkError) {
      return NextResponse.json({ error: linkError.message }, { status: 400 });
    }

    return NextResponse.json({ problem: problemData, userProblem: userProblem[0] }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
