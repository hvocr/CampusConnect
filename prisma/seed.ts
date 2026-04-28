import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@myschool.edu' },
    update: {},
    create: {
      email: 'admin@myschool.edu',
      password: hashedPassword,
      name: 'Admin User',
      campusEmailVerified: true,
      isAdmin: true,
    },
  });

  // Create sample student users
  const student1 = await prisma.user.upsert({
    where: { email: 'student1@myschool.edu' },
    update: {},
    create: {
      email: 'student1@myschool.edu',
      password: await bcrypt.hash('password123', 10),
      name: 'Alice Johnson',
      campusEmailVerified: true,
      interests: {
        create: [
          { interest: 'Python' },
          { interest: 'AI' },
          { interest: 'Web Dev' },
        ],
      },
    },
  });

  const student2 = await prisma.user.upsert({
    where: { email: 'student2@myschool.edu' },
    update: {},
    create: {
      email: 'student2@myschool.edu',
      password: await bcrypt.hash('password123', 10),
      name: 'Bob Smith',
      campusEmailVerified: true,
      interests: {
        create: [
          { interest: 'Python' },
          { interest: 'Data Science' },
          { interest: 'AI' },
        ],
      },
    },
  });

  // Create sample items
  await prisma.item.create({
    data: {
      title: 'Introduction to Algorithms (CLRS)',
      description: 'Classic algorithms textbook, good condition',
      category: 'BOOKS',
      available: true,
      ownerId: student1.id,
      imageUrl: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
    },
  });

  await prisma.item.create({
    data: {
      title: 'Arduino Uno Kit',
      description: 'Complete starter kit with sensors and breadboard',
      category: 'LAB_EQUIPMENT',
      available: true,
      ownerId: student2.id,
    },
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
