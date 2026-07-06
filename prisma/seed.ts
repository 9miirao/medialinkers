import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const demoLeads = [
  { firstName: "Ahmed", lastName: "Khan", email: "ahmed.khan@gmail.com", phone: "+92 300 1234567", company: "Khan Traders", service: "SEO", budget: "Rs. 30,000 – Rs. 60,000", message: "We want to rank on first page for our main keywords in Lahore.", source: "SEO Page — Estimate Form", status: "new" },
  { firstName: "Fatima", lastName: "Malik", email: "fatima.malik@outlook.com", phone: "+92 333 9876543", company: "Glow Studio", service: "Social Media Marketing", budget: "Rs. 60,000 – Rs. 1,20,000", message: "We need Instagram and TikTok management for our beauty brand.", source: "SMM Page — CTA Band", status: "contacted" },
  { firstName: "Usman", lastName: "Raza", email: "usman@techsolutions.pk", phone: "+92 321 5556677", company: "Tech Solutions PK", service: "Web Design/Development", budget: "Rs. 1,20,000+", message: "Need a complete website rebuild with custom CMS and booking system.", source: "Contact Page", status: "new" },
  { firstName: "Sara", lastName: "Hussain", email: "sara.hussain@yahoo.com", phone: "", company: "", service: "Content Writing", budget: "Rs. 30,000 – Rs. 60,000", message: "Looking for SEO blog writing services for my fashion blog.", source: "Content Writing Page — Estimate Form", status: "closed" },
  { firstName: "Bilal", lastName: "Ahmed", email: "bilal@restaurantpk.com", phone: "+92 345 7788990", company: "Spice Garden Restaurant", service: "PPC Advertising", budget: "Rs. 60,000 – Rs. 1,20,000", message: "We want Google Ads for our restaurant chain across 3 cities.", source: "PPC Page — CTA Band", status: "contacted" },
  { firstName: "Zara", lastName: "Sheikh", email: "zara.sheikh@gmail.com", phone: "+92 311 2233445", company: "ZS Boutique", service: "Social Media Marketing", budget: "Rs. 30,000 – Rs. 60,000", message: "Need Facebook and Instagram ads for our clothing brand launch.", source: "SMM Page — Estimate Form", status: "new" },
  { firstName: "Omar", lastName: "Farooq", email: "omar.farooq@clinicpk.com", phone: "+92 322 9988776", company: "HealthFirst Clinic", service: "SEO", budget: "Rs. 60,000 – Rs. 1,20,000", message: "We need local SEO to appear in Google Maps searches in Karachi.", source: "SEO Page — CTA Band", status: "new" },
  { firstName: "Aisha", lastName: "Noor", email: "aisha.noor@gmail.com", phone: "+92 300 6655443", company: "", service: "Content Writing", budget: "Under Rs. 30,000", message: "Need product descriptions for my Shopify store — around 50 products.", source: "Contact Page", status: "new" },
];

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@medialinkers.com";
  console.log(`Seeding admin user: ${adminEmail}...`);
  const hashedPassword = await bcrypt.hash("Admin@123456", 12);
  
  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {
      password: hashedPassword,
    },
    create: {
      email: adminEmail,
      password: hashedPassword,
      name: "Media Linkers Admin",
    },
  });
  console.log(`✓ Admin user verified/created — Email: ${adminEmail} | Password: Admin@123456`);

  console.log("Seeding demo leads...");
  let createdCount = 0;
  for (const lead of demoLeads) {
    const existing = await prisma.lead.findUnique({
      where: { email: lead.email },
    });
    if (!existing) {
      await prisma.lead.create({ data: lead });
      createdCount++;
    }
  }
  console.log(`✓ ${createdCount} new demo leads created (${demoLeads.length - createdCount} already existed)`);
  console.log("\nAll done!");
}

main().catch(console.error).finally(() => prisma.$disconnect());