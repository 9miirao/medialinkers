import bcrypt from "bcryptjs";

async function main() {
  const hashInDb = "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/RgDHL4Jpe";
  const passwords = [
    "Admin@123456",
    "admin@123456",
    "Admin123456",
    "admin123",
    "Admin@123",
  ];
  
  for (const pw of passwords) {
    const match = await bcrypt.compare(pw, hashInDb);
    console.log(`Password: "${pw}" -> Match: ${match}`);
  }
}

main().catch(console.error);
