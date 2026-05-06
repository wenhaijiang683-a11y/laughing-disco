import "dotenv/config";

// 数据库连接地址（Neon PostgreSQL）
const NEON_DB_URL = "postgresql://neondb_owner:npg_5KMe9GwxTiAD@ep-old-fog-aq41028v-pooler.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require";

function required(name: string): string {
  const value = process.env[name];
  if (!value && process.env.NODE_ENV === "production") {
    // 生产环境使用硬编码的 fallback
    if (name === "DATABASE_URL") return NEON_DB_URL;
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value ?? "";
}

export const env = {
  appId: required("APP_ID"),
  appSecret: required("APP_SECRET"),
  isProduction: process.env.NODE_ENV === "production",
  databaseUrl: required("DATABASE_URL") || NEON_DB_URL,
};
