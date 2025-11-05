import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(req, res) {
  try {
    const reminders = await prisma.reminder.findMany({
      where: { userId: 1 }, // Hardcoded for now, should be dynamic when auth is added
      orderBy: { time: 'asc' }
    });
    return new Response(JSON.stringify(reminders), { status: 200 });
  } catch (error) {
    console.error('Error fetching reminders:', error);
    return new Response(JSON.stringify({ error: 'Failed to fetch reminders' }), { status: 500 });
  }
}
