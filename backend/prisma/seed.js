const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const exercises = [
  { name: 'Bench Press', muscleGroup: 'Chest', description: 'Compound chest exercise' },
  { name: 'Incline Bench Press', muscleGroup: 'Chest', description: 'Upper chest focus' },
  { name: 'Dumbbell Flyes', muscleGroup: 'Chest', description: 'Chest isolation' },
  { name: 'Push-ups', muscleGroup: 'Chest', description: 'Bodyweight chest exercise' },
  
  { name: 'Squat', muscleGroup: 'Legs', description: 'Compound leg exercise' },
  { name: 'Leg Press', muscleGroup: 'Legs', description: 'Quad focused' },
  { name: 'Lunges', muscleGroup: 'Legs', description: 'Unilateral leg work' },
  { name: 'Leg Extension', muscleGroup: 'Legs', description: 'Quad isolation' },
  { name: 'Leg Curl', muscleGroup: 'Legs', description: 'Hamstring isolation' },
  { name: 'Calf Raises', muscleGroup: 'Legs', description: 'Calf development' },
  
  { name: 'Deadlift', muscleGroup: 'Back', description: 'Full back compound' },
  { name: 'Pull-ups', muscleGroup: 'Back', description: 'Lat development' },
  { name: 'Barbell Row', muscleGroup: 'Back', description: 'Mid-back thickness' },
  { name: 'Lat Pulldown', muscleGroup: 'Back', description: 'Lat width' },
  { name: 'Seated Cable Row', muscleGroup: 'Back', description: 'Mid-back' },
  
  { name: 'Overhead Press', muscleGroup: 'Shoulders', description: 'Compound shoulder press' },
  { name: 'Lateral Raises', muscleGroup: 'Shoulders', description: 'Side delt isolation' },
  { name: 'Front Raises', muscleGroup: 'Shoulders', description: 'Front delt isolation' },
  { name: 'Rear Delt Flyes', muscleGroup: 'Shoulders', description: 'Rear delt isolation' },
  
  { name: 'Barbell Curl', muscleGroup: 'Arms', description: 'Bicep mass builder' },
  { name: 'Hammer Curl', muscleGroup: 'Arms', description: 'Bicep and forearm' },
  { name: 'Tricep Dips', muscleGroup: 'Arms', description: 'Tricep compound' },
  { name: 'Skull Crushers', muscleGroup: 'Arms', description: 'Tricep isolation' },
  { name: 'Cable Tricep Pushdown', muscleGroup: 'Arms', description: 'Tricep isolation' },
  
  { name: 'Plank', muscleGroup: 'Core', description: 'Core stability' },
  { name: 'Crunches', muscleGroup: 'Core', description: 'Ab isolation' },
  { name: 'Russian Twists', muscleGroup: 'Core', description: 'Oblique work' },
  { name: 'Hanging Leg Raises', muscleGroup: 'Core', description: 'Lower ab focus' },
];

async function main() {
  console.log('🌱 Seeding database with initial exercises...');

  for (const exercise of exercises) {
    await prisma.exercise.create({
      data: exercise,
    });
  }

  console.log('✅ Seeded', exercises.length, 'exercises successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
