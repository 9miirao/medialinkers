import { PrismaClient } from "@prisma/client";

async function test(name: string, url: string) {
  console.log(`\n--- Testing ${name} ---`);
  const prisma = new PrismaClient({
    datasources: {
      db: {
        url: url,
      },
    },
  });
  try {
    const users = await prisma.adminUser.findMany();
    console.log(`Success! Found ${users.length} admin users.`);
    console.log(users);
  } catch (err: any) {
    console.error(`Failed:`, err.message || err);
  } finally {
    await prisma.$disconnect();
  }
}

async function main() {
  const url1 = "postgresql://postgres.pliyhupwgfjwbzvlvqul:Medialinkers2024@aws-1-ap-southeast-1.pooler.supabase.com:5432/postgres";
  await test("URL 1 (Pooler 5432)", url1);

  const url2 = "postgresql://postgres.pliyhupwgfjwbzvlvqul:Medialinkers2024@aws-1-ap-southeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true";
  await test("URL 2 (Pooler 6543 with pgbouncer=true)", url2);

  const url3 = "postgresql://postgres.pliyhupwgfjwbzvlvqul:Medialinkers2024@aws-1-ap-southeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1";
  await test("URL 3 (Pooler 6543 with connection_limit=1)", url3);
  
  const url4 = "postgresql://postgres.pliyhupwgfjwbzvlvqul:Medialinkers2024@db.pliyhupwgfjwbzvlvqul.supabase.co:5432/postgres";
  await test("URL 4 (Direct DB connection 5432)", url4);
}

main().catch(console.error);
