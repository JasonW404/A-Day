import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(req, res) {
  try {
    const body = await req.json();
    const { title, content, time, priority, category } = body;

    if (!title || !time) {
      return new Response(JSON.stringify({ error: 'Title and time are required.' }), { status: 400 });
    }

    const reminder = await prisma.reminder.create({
      data: {
        title,
        content: content || null,
        time: new Date(time),
        priority: priority || 'MEDIUM',
        category: category || null,
        userId: 1 // Hardcoded for now, should be dynamic when auth is added
      },
    });

    return new Response(JSON.stringify(reminder), { status: 200 });
  } catch (error) {
    console.error('Error saving reminder:', error);
    return new Response(JSON.stringify({ error: 'Failed to save reminder' }), { status: 500 });
  }
}
