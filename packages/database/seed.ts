import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seed() {
  try {
    const includeDemoData = process.env.SEED_DEMO_DATA === 'true';
    console.log('Starting database seed...');

    // Clear existing data
    console.log('🧹 Cleaning existing data...');
    await prisma.player.deleteMany();
    await prisma.room.deleteMany();
    await prisma.game.deleteMany();

    // Create base games
    console.log('🎮 Creating games...');
    const games = await Promise.all([
      prisma.game.create({
        data: {
          slug: 'fishing',
          name: 'Fishing Game',
        },
      }),
      prisma.game.create({
        data: {
          slug: 'kniffel',
          name: 'Kniffel',
        },
      }),
      prisma.game.create({
        data: {
          slug: 'nim',
          name: 'Nim',
        },
      }),
    ]);

    console.log('✅ Base games created:', games.map(g => g.name).join(', '));

    // Optionally create demo data
    if (includeDemoData) {
      console.log('🎲 Creating demo rooms and players...');
      
      // Create a demo room for each game
      for (const game of games) {
        const roomCode = game.slug.toUpperCase().slice(0, 4) + '01';
        const room = await prisma.room.create({
          data: {
            gameId: game.id,
            hostName: 'DemoHost',
            code: roomCode,
            isActive: true,
            players: {
              create: [
                { name: 'Player1' },
                { name: 'Player2' },
                ...(game.slug === 'kniffel' ? [{ name: 'Player3' }] : []),
              ],
            },
          },
          include: {
            players: true,
          },
        });
        console.log(`📋 Created demo room for ${game.name} with code: ${room.code}`);
      }
      console.log('✅ Demo data created successfully');
    }

    console.log('🎉 Seeding complete!');
  } catch (error) {
    console.error('❌ Error during seeding:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
