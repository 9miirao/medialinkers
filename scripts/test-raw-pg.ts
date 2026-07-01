import pg from "pg";
const { Client } = pg;

async function test(name: string, connectionString: string) {
  console.log(`\n--- Testing ${name} ---`);
  const client = new Client({ connectionString });
  try {
    await client.connect();
    console.log("Success! Connected to database.");
    const res = await client.query("SELECT * FROM \"AdminUser\"");
    console.log("Admin Users:", res.rows);
  } catch (err: any) {
    console.error("Connection failed with error:");
    console.error(err);
  } finally {
    await client.end().catch(() => {});
  }
}

async function main() {
  const url1 = "postgresql://postgres.pliyhupwgfjwbzvlvqul:Medialinkers2024@aws-1-ap-southeast-1.pooler.supabase.com:5432/postgres";
  await test("Pooler 5432", url1);

  const url2 = "postgresql://postgres.pliyhupwgfjwbzvlvqul:Medialinkers2024@db.pliyhupwgfjwbzvlvqul.supabase.co:5432/postgres";
  await test("Direct 5432", url2);
}

main().catch(console.error);
