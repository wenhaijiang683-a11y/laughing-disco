// 数据库连接配置 - 硬编码正确的 Neon PostgreSQL 地址
// 注意：Netlify 环境变量中可能有旧的错误地址，这里直接覆盖
const NEON_DB_URL = "postgresql://neondb_owner:npg_5KMe9GwxTiAD@ep-old-fog-aq41028v-pooler.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require";

export const env = {
  appId: process.env.APP_ID || "",
  appSecret: process.env.APP_SECRET || "",
  isProduction: process.env.NODE_ENV === "production",
  // 强制使用正确的数据库地址，忽略环境变量中的旧地址
  databaseUrl: NEON_DB_URL,
};
