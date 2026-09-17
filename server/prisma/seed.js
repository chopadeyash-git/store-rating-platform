const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  const hashPassword = async (password) => bcrypt.hash(password, 10);

  // Create Admin
  const admin = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      name: "System Administrator User",
      email: "admin@example.com",
      passwordHash: await hashPassword("Admin@1234"),
      address: "Admin Office, Mumbai, Maharashtra, India",
      role: "ADMIN",
    },
  });
  console.log("Created admin:", admin.email);

  // Create Store Owners
  const owner1 = await prisma.user.upsert({
    where: { email: "rahul.owner@example.com" },
    update: {},
    create: {
      name: "Rahul Sharma Store Owner",
      email: "rahul.owner@example.com",
      passwordHash: await hashPassword("Owner@1234"),
      address: "FC Road, Pune, Maharashtra, India",
      role: "STORE_OWNER",
    },
  });

  const owner2 = await prisma.user.upsert({
    where: { email: "priya.owner@example.com" },
    update: {},
    create: {
      name: "Priya Patil Restaurant Owner",
      email: "priya.owner@example.com",
      passwordHash: await hashPassword("Owner@1234"),
      address: "Baner Road, Pune, Maharashtra, India",
      role: "STORE_OWNER",
    },
  });

  console.log("Created store owners:", owner1.email, owner2.email);

  // Create Normal Users
  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: "amit.joshi@example.com" },
      update: {},
      create: {
        name: "Amit Joshi Regular Customer",
        email: "amit.joshi@example.com",
        passwordHash: await hashPassword("User@12345"),
        address: "Koregaon Park, Pune, Maharashtra, India",
        role: "USER",
      },
    }),
    prisma.user.upsert({
      where: { email: "sneha.kulkarni@example.com" },
      update: {},
      create: {
        name: "Sneha Kulkarni Software Engineer",
        email: "sneha.kulkarni@example.com",
        passwordHash: await hashPassword("User@12345"),
        address: "Hinjewadi Phase One, Pune, Maharashtra",
        role: "USER",
      },
    }),
    prisma.user.upsert({
      where: { email: "vikram.desai@example.com" },
      update: {},
      create: {
        name: "Vikram Desai Product Manager",
        email: "vikram.desai@example.com",
        passwordHash: await hashPassword("User@12345"),
        address: "Viman Nagar, Pune, Maharashtra, India",
        role: "USER",
      },
    }),
    prisma.user.upsert({
      where: { email: "ananya.sharma@example.com" },
      update: {},
      create: {
        name: "Ananya Sharma Marketing Lead",
        email: "ananya.sharma@example.com",
        passwordHash: await hashPassword("User@12345"),
        address: "Kothrud, Pune, Maharashtra, India",
        role: "USER",
      },
    }),
    prisma.user.upsert({
      where: { email: "rohan.mehta@example.com" },
      update: {},
      create: {
        name: "Rohan Mehta Data Scientist",
        email: "rohan.mehta@example.com",
        passwordHash: await hashPassword("User@12345"),
        address: "Wakad, Pune, Maharashtra, India",
        role: "USER",
      },
    }),
  ]);
  console.log("Created", users.length, "normal users");

  // Create Stores
  const store1 = await prisma.store.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: "Pune Coffee House",
      email: "coffeehouse@example.com",
      address: "FC Road, Shivajinagar, Pune, Maharashtra",
      ownerId: owner1.id,
    },
  });

  const store2 = await prisma.store.upsert({
    where: { id: 2 },
    update: {},
    create: {
      name: "Mumbai Bistro Kitchen",
      email: "bistro@example.com",
      address: "Baner Road, Baner, Pune, Maharashtra",
      ownerId: owner1.id,
    },
  });

  const store3 = await prisma.store.upsert({
    where: { id: 3 },
    update: {},
    create: {
      name: "Priya Delicious Restaurant",
      email: "priyarestaurant@example.com",
      address: "Koregaon Park, Pune, Maharashtra, India",
      ownerId: owner2.id,
    },
  });

  const store4 = await prisma.store.upsert({
    where: { id: 4 },
    update: {},
    create: {
      name: "Green Garden Organic Cafe",
      email: "greengarden@example.com",
      address: "Viman Nagar, Pune, Maharashtra, India",
      ownerId: owner2.id,
    },
  });

  const store5 = await prisma.store.upsert({
    where: { id: 5 },
    update: {},
    create: {
      name: "Spice Route Indian Kitchen",
      email: "spiceroute@example.com",
      address: "Hinjewadi, Pune, Maharashtra, India",
      ownerId: owner1.id,
    },
  });

  console.log("Created 5 stores");

  const stores = [store1, store2, store3, store4, store5];

  // Create Ratings
  const ratingsData = [
    { userId: users[0].id, storeId: store1.id, rating: 5 },
    { userId: users[1].id, storeId: store1.id, rating: 4 },
    { userId: users[2].id, storeId: store1.id, rating: 4 },
    { userId: users[3].id, storeId: store1.id, rating: 3 },
    { userId: users[0].id, storeId: store2.id, rating: 4 },
    { userId: users[1].id, storeId: store2.id, rating: 5 },
    { userId: users[2].id, storeId: store2.id, rating: 3 },
    { userId: users[0].id, storeId: store3.id, rating: 5 },
    { userId: users[3].id, storeId: store3.id, rating: 4 },
    { userId: users[4].id, storeId: store3.id, rating: 4 },
    { userId: users[1].id, storeId: store4.id, rating: 2 },
    { userId: users[2].id, storeId: store4.id, rating: 3 },
    { userId: users[4].id, storeId: store5.id, rating: 5 },
    { userId: users[3].id, storeId: store5.id, rating: 4 },
  ];

  for (const rd of ratingsData) {
    await prisma.rating.upsert({
      where: { userId_storeId: { userId: rd.userId, storeId: rd.storeId } },
      update: {},
      create: rd,
    });
  }

  console.log("Created", ratingsData.length, "ratings");
  console.log("\nSeed credentials:");
  console.log("  Admin:       admin@example.com       / Admin@1234");
  console.log("  Owner 1:     rahul.owner@example.com  / Owner@1234");
  console.log("  Owner 2:     priya.owner@example.com  / Owner@1234");
  console.log("  Users:       amit.joshi@example.com   / User@12345");
  console.log("               (and 4 more users)");
  console.log("\nSeeding complete!");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
