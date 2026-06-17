import { execSync } from 'child_process';

export default async function () {
  process.env.DATABASE_URL = "postgresql://postgres@127.0.0.1:5432/test_agenda?schema=public";
  console.log("Setting up test database...");
  execSync('npx prisma db push --accept-data-loss', { stdio: 'inherit' });
}
