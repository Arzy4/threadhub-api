import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import * as bcrypt from 'bcrypt';

// DATABASE CONFIGURATION
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not configured');
}

const adapter = new PrismaPg({ connectionString });

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Starting database seeding...');

  // HASH DUMMY PASSWORDS
  const johnPasswordHash = await bcrypt.hash('ThreadHub123', 12);
  const janePasswordHash = await bcrypt.hash('ThreadHub123', 12);

  // USERS DATA
  const users = [
    {
      id: 'U001',
      username: 'johndoe',
      email: 'johndoe@example.com',
      passwordHash: johnPasswordHash,
      createdAt: new Date('2026-04-20T10:00:00Z'),
    },
    {
      id: 'U002',
      username: 'janedoe',
      email: 'jane@example.com',
      passwordHash: janePasswordHash,
      createdAt: new Date('2026-04-21T14:30:00Z'),
    },
  ];

  // SEED USERS
  for (const user of users) {
    await prisma.user.upsert({
      where: { id: user.id },
      update: {},
      create: user,
    });
  }

  console.log('Users seeded successfully');

  // THREADS DATA
  const threads = [
    {
      id: 'T101',
      userId: 'U001',
      title: 'How do I set up environment variables in Node.js?',
      content:
        'I am new to backend development and confused about how to hide my API keys. Could someone explain how to use dotenv?',
      createdAt: new Date('2026-04-22T08:15:00Z'),
      updatedAt: new Date('2026-04-22T08:15:00Z'),
    },
    {
      id: 'T102',
      userId: 'U002',
      title: 'When should I use PostgreSQL vs MongoDB?',
      content:
        'For a medium-scale e-commerce project, which database is more recommended and why?',
      createdAt: new Date('2026-04-22T09:45:00Z'),
      updatedAt: new Date('2026-04-22T10:00:00Z'),
    },
    {
      id: 'T103',
      userId: 'U001',
      title: 'Getting a CORS error when hitting the API from React',
      content:
        "I keep getting an 'Access-Control-Allow-Origin' error. How do I handle this on the Express.js side?",
      createdAt: new Date('2026-04-22T11:20:00Z'),
      updatedAt: new Date('2026-04-22T11:20:00Z'),
    },
  ];

  // SEED THREADS
  for (const thread of threads) {
    await prisma.thread.upsert({
      where: { id: thread.id },
      update: {},
      create: thread,
    });
  }

  console.log('Threads seeded successfully');

  // SYNCHRONIZE USER ID SEQUENCE
  await prisma.$queryRaw`
  SELECT setval(
    'user_id_seq',
    GREATEST(
      (
        SELECT last_value + CASE WHEN is_called THEN 1 ELSE 0 END
        FROM user_id_seq
      ),
      COALESCE(
        (
          SELECT MAX(SUBSTRING(id FROM 2)::BIGINT)
          FROM users
          WHERE id ~ '^U[0-9]+$'
        ),
        0
      ) + 1
    ),
    false
  )::TEXT;
`;

  // SYNCHRONIZE THREAD ID SEQUENCE
  await prisma.$queryRaw`
  SELECT setval(
    'thread_id_seq',
    GREATEST(
      (
        SELECT last_value + CASE WHEN is_called THEN 1 ELSE 0 END
        FROM thread_id_seq
      ),
      COALESCE(
        (
          SELECT MAX(SUBSTRING(id FROM 2)::BIGINT)
          FROM threads
          WHERE id ~ '^T[0-9]+$'
        ),
        100
      ) + 1
    ),
    false
  )::TEXT;
`;

  console.log('ID sequences synchronized successfully');
  console.log('Database seeding completed successfully');
}

main()
  .catch((error) => {
    console.error('Database seeding failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
