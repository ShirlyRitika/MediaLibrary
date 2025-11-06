import prisma from "./prismaClient";

async function main() {
  const seedData = [
    {
      title: "Inception",
      type: "Movie",
      director: "Christopher Nolan",
      budget: "$160M",
      location: "LA, Paris",
      duration: "148 min",
      year: "2010"
    },
    {
      title: "Breaking Bad",
      type: "TV Show",
      director: "Vince Gilligan",
      budget: "$3M/ep",
      location: "Albuquerque",
      duration: "49 min/ep",
      year: "2008-2013"
    }
  ];

  for (const item of seedData) {
    await prisma.media.create({
      data: {
        title: item.title,
        type: item.type,
        director: item.director,
        budget: item.budget,
        location: item.location,
        duration: item.duration,
        year: item.year
      }
    });
  }

  console.log("Seeded ✅");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
