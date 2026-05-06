import "dotenv/config";

// Neon PostgreSQL 数据库连接地址（硬编码 fallback，确保 Netlify 部署后可用）
const NEON_DB_URL = "postgresql://neondb_owner:npg_5KMe9GwxTiAD@ep-old-fog-aq41028v-pooler.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require";

function getEnv(name: string, fallback?: string): string {
  const value = process.env[name];
  if (value) return value;
  if (fallback) return fallback;
  return "";
}

export const env = {
  appId: getEnv("APP_ID"),
  appSecret: getEnv("APP_SECRET"),
  isProduction: process.env.NODE_ENV === "production",
  databaseUrl: getEnv("DATABASE_URL", NEON_DB_URL),
};
