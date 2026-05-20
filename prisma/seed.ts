import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

function daysAgo(days: number): Date {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
}

const users = [
  { id: "user_maya_chen", email: "maya.chen@example.com", name: "Maya Chen" },
  {
    id: "user_jordan_lee",
    email: "jordan.lee@example.com",
    name: "Jordan Lee",
  },
  {
    id: "user_samira_okonkwo",
    email: "samira.okonkwo@example.com",
    name: "Samira Okonkwo",
  },
  {
    id: "user_eli_navarro",
    email: "eli.navarro@example.com",
    name: "Eli Navarro",
  },
  {
    id: "user_hannah_brooks",
    email: "hannah.brooks@example.com",
    name: "Hannah Brooks",
  },
  {
    id: "user_diego_martinez",
    email: "diego.martinez@example.com",
    name: "Diego Martinez",
  },
] as const;

const products = [
  {
    id: "general-admission",
    name: "General Admission (12+)",
    description:
      "Full-day access to WonderWorld main park, including rides, parades, and the Night Spectacle fireworks.",
    price: "129.00",
  },
  {
    id: "child-admission",
    name: "Child Admission (3–11)",
    description:
      "Day pass for guests ages 3–11. Children under 3 enter free with a paying adult.",
    price: "109.00",
  },
  {
    id: "fastlane-pass",
    name: "FastLane Pass Add-on",
    description:
      "Skip regular lines on select coasters and indoor attractions. Valid for one park day.",
    price: "59.00",
  },
  {
    id: "annual-pass",
    name: "WonderWorld Annual Pass",
    description:
      "Unlimited visits for 12 months, preferred parking, and member-only event previews.",
    price: "899.00",
  },
  {
    id: "phantom-vale-coaster",
    name: "Phantom Vale Coaster Experience",
    description:
      "Priority boarding for the park’s signature haunted high-speed coaster in Thrill Ridge.",
    price: "24.00",
  },
  {
    id: "wonderworld-hotel-standard",
    name: "WonderWorld Hotel – Standard Room",
    description:
      "On-site stay for up to 4 guests with early park entry at 8:00 AM and complimentary breakfast.",
    price: "299.00",
  },
  {
    id: "twilight-river-cruise",
    name: "Twilight River Cruise",
    description:
      "Evening scenic boat ride through Mystic Gardens with live narration and soft lighting.",
    price: "18.00",
  },
  {
    id: "pixie-meadow-plush",
    name: "Pixie Meadow Plush – Sparklewing",
    description:
      "Official park souvenir plush from the Pixie Meadow gift shop. One size, assorted colors.",
    price: "34.99",
  },
] as const;

type ReviewSeed = {
  id: string;
  productId: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: Date;
};

const reviews: ReviewSeed[] = [
  {
    id: "rev_ga_01",
    productId: "general-admission",
    userId: "user_maya_chen",
    rating: 5,
    comment:
      "Worth every dollar. We rode Quest of the Crystal Guardians twice and still caught the parade. Lines were manageable before noon.",
    createdAt: daysAgo(12),
  },
  {
    id: "rev_ga_02",
    productId: "general-admission",
    userId: "user_jordan_lee",
    rating: 4,
    comment:
      "Great day overall, but food court seating filled up fast around 1 PM. Download the app for wait times—it helped a lot.",
    createdAt: daysAgo(9),
  },
  {
    id: "rev_ga_03",
    productId: "general-admission",
    userId: "user_diego_martinez",
    rating: 5,
    comment:
      "Brought my parents and kids—something for everyone. Fireworks at closing were the highlight.",
    createdAt: daysAgo(4),
  },
  {
    id: "rev_child_01",
    productId: "child-admission",
    userId: "user_hannah_brooks",
    rating: 5,
    comment:
      "My 6-year-old loved Snuggle Safari Train and the splash pad. Staff were patient with first-time visitors.",
    createdAt: daysAgo(14),
  },
  {
    id: "rev_child_02",
    productId: "child-admission",
    userId: "user_samira_okonkwo",
    rating: 4,
    comment:
      "Good value for a full day. Wish there were more shaded rest areas near Pixie Meadow.",
    createdAt: daysAgo(6),
  },
  {
    id: "rev_fastlane_01",
    productId: "fastlane-pass",
    userId: "user_eli_navarro",
    rating: 5,
    comment:
      "Saved us over two hours on AetherStorm and Phantom Vale. Essential if you’re only visiting one day.",
    createdAt: daysAgo(11),
  },
  {
    id: "rev_fastlane_02",
    productId: "fastlane-pass",
    userId: "user_maya_chen",
    rating: 3,
    comment:
      "Helpful on big rides, but not every attraction accepts FastLane. Read the list at guest services first.",
    createdAt: daysAgo(3),
  },
  {
    id: "rev_annual_01",
    productId: "annual-pass",
    userId: "user_jordan_lee",
    rating: 5,
    comment:
      "Paid for itself after the fourth visit. Parking included and the member preview nights are a nice perk.",
    createdAt: daysAgo(45),
  },
  {
    id: "rev_phantom_01",
    productId: "phantom-vale-coaster",
    userId: "user_eli_navarro",
    rating: 5,
    comment:
      "Intense but smooth. The indoor drop caught me off guard—in the best way. Not for anyone afraid of the dark.",
    createdAt: daysAgo(8),
  },
  {
    id: "rev_phantom_02",
    productId: "phantom-vale-coaster",
    userId: "user_diego_martinez",
    rating: 4,
    comment:
      "Incredible theming. Wait was 70 minutes without FastLane; worth it once.",
    createdAt: daysAgo(2),
  },
  {
    id: "rev_hotel_01",
    productId: "wonderworld-hotel-standard",
    userId: "user_samira_okonkwo",
    rating: 5,
    comment:
      "Early entry made our morning magical. Room was clean, quiet, and a short walk to the main gate.",
    createdAt: daysAgo(20),
  },
  {
    id: "rev_hotel_02",
    productId: "wonderworld-hotel-standard",
    userId: "user_hannah_brooks",
    rating: 4,
    comment:
      "Character breakfast was a hit with the kids. Check-in was busy at 3 PM—arrive a little later if you can.",
    createdAt: daysAgo(7),
  },
  {
    id: "rev_cruise_01",
    productId: "twilight-river-cruise",
    userId: "user_maya_chen",
    rating: 5,
    comment:
      "Peaceful end to a loud, fun day. Narrator shared little-known park history. Book before sunset.",
    createdAt: daysAgo(5),
  },
  {
    id: "rev_plush_01",
    productId: "pixie-meadow-plush",
    userId: "user_hannah_brooks",
    rating: 4,
    comment:
      "Soft, well-made, and my daughter sleeps with it every night. Slightly pricey for a plush but on-brand.",
    createdAt: daysAgo(10),
  },
  {
    id: "rev_plush_02",
    productId: "pixie-meadow-plush",
    userId: "user_jordan_lee",
    rating: 5,
    comment:
      "Picked up at the shop near the carousel—checkout line moved quickly. Great gift souvenir.",
    createdAt: daysAgo(1),
  },
];

async function main() {
  console.log("Seeding WonderWorld database…");

  await prisma.$transaction([
    prisma.reviewSummary.deleteMany(),
    prisma.review.deleteMany(),
    prisma.product.deleteMany(),
    prisma.user.deleteMany({
      where: { id: { in: users.map((u) => u.id) } },
    }),
  ]);

  await prisma.user.createMany({
    data: users.map((u) => ({ ...u })),
    skipDuplicates: true,
  });

  await prisma.product.createMany({
    data: products.map((p) => ({
      ...p,
      price: p.price,
    })),
  });

  for (const review of reviews) {
    await prisma.review.create({ data: review });
  }

  console.log(
    `Done: ${users.length} users, ${products.length} products, ${reviews.length} reviews.`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
