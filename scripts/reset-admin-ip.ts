import pg from "pg";
import bcrypt from "bcryptjs";
const { Client } = pg;

async function main() {
  // Use direct IP to bypass local DNS lookup issues
  const connectionString = "postgresql://postgres.pliyhupwgfjwbzvlvqul:Medialinkers2024@54.179.210.0:5432/postgres";
  const client = new Client({ connectionString });
  
  try {
    await client.connect();
    console.log("Connected to database successfully via IP.");
    
    const hashedPassword = await bcrypt.hash("Admin@123456", 12);
    
    // Update the password of admin@medialinkers.com
    const res = await client.query(
      "UPDATE \"AdminUser\" SET password = $1 WHERE email = $2 RETURNING email, name",
      [hashedPassword, "admin@medialinkers.com"]
    );
    
    if (res.rowCount && res.rowCount > 0) {
      console.log("✓ Successfully reset password for admin@medialinkers.com to 'Admin@123456'");
      console.log("Updated user:", res.rows[0]);
    } else {
      console.log("admin@medialinkers.com not found. Inserting new admin user...");
      const insertRes = await client.query(
        "INSERT INTO \"AdminUser\" (email, password, name) VALUES ($1, $2, $3) RETURNING email, name",
        ["admin@medialinkers.com", hashedPassword, "Media Linkers Admin"]
      );
      console.log("✓ Successfully created admin@medialinkers.com with password 'Admin@123456'");
      console.log("Created user:", insertRes.rows[0]);
    }
  } catch (err) {
    console.error("Error updating database:", err);
  } finally {
    await client.end();
  }
}

main().catch(console.error);
