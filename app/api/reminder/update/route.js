import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request) {
  try {
    const { id, title, content, time, priority, category } = await request.json();

    if (!id || !title || !time) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const updatedReminder = await prisma.reminder.update({
      where: { id: parseInt(id) },
      data: {
        title,
        content: content || null,
        time: new Date(time),
        priority: priority || 'MEDIUM',
        category: category || null,
      },
    });

    return new Response(JSON.stringify(updatedReminder), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error updating reminder:', error);
    return new Response(JSON.stringify({ error: 'Failed to update reminder' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
