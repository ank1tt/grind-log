export async function fetchUserProblems(token: string) {
  try {
    const response = await fetch('/api/problems', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch problems');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching problems:', error);
    return [];
  }
}

export async function createProblem(problemId: string, description: string, tags: string[], token: string) {
  try {
    const response = await fetch('/api/problems', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ problemId, description, tags }),
    });

    if (!response.ok) {
      throw new Error('Failed to create problem');
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating problem:', error);
    throw error;
  }
}
