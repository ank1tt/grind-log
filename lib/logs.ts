export async function fetchUserLogs(userId?: string) {
  try {
    const response = await fetch('/api/logs', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch logs');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching logs:', error);
    return [];
  }
}
