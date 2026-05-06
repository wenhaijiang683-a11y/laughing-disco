import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { users, userAssets, authSubmissions, bankCards } from "@db/schema";
import { eq, sql } from "drizzle-orm";

// 自动创建users和user_assets表的辅助函数
async function ensureUsersTable() {
  const db = getDb();
  try {
    await db.execute(sql`SELECT 1 FROM users LIMIT 1`);
  } catch {
    // 表不存在，创建所有表
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        phone VARCHAR(20) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        avatar VARCHAR(500),
        is_real_name BOOLEAN DEFAULT FALSE,
        is_bank_bound BOOLEAN DEFAULT FALSE,
        real_name_submitted BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS user_assets (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        balance REAL DEFAULT 0,
        hold_value REAL DEFAULT 0,
        frozen REAL DEFAULT 0,
        total_profit REAL DEFAULT 0,
        today_profit REAL DEFAULT 0,
        points INTEGER DEFAULT 0,
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS auth_submissions (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        real_name VARCHAR(100),
        id_card VARCHAR(50),
        front_img TEXT,
        back_img TEXT,
        hold_img TEXT,
        status VARCHAR(20) DEFAULT 'pending',
        reject_reason VARCHAR(255),
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS bank_cards (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        bank VARCHAR(100) NOT NULL,
        card_no VARCHAR(50) NOT NULL,
        branch VARCHAR(200),
        phone VARCHAR(20),
        is_default BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS recharge_records (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        amount REAL NOT NULL,
        method VARCHAR(255) NOT NULL,
        status VARCHAR(20) DEFAULT 'pending',
        reject_reason VARCHAR(255),
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS withdraw_records (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        amount REAL NOT NULL,
        bank VARCHAR(255) NOT NULL,
        status VARCHAR(20) DEFAULT 'pending',
        reject_reason VARCHAR(255),
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS stocks (
        id SERIAL PRIMARY KEY,
        code VARCHAR(20) NOT NULL UNIQUE,
        name VARCHAR(100) NOT NULL,
        name_en VARCHAR(100),
        price REAL DEFAULT 0,
        change REAL DEFAULT 0,
        change_percent REAL DEFAULT 0,
        market VARCHAR(50) DEFAULT '港股',
        volume VARCHAR(50),
        turnover VARCHAR(50),
        high REAL DEFAULT 0,
        low REAL DEFAULT 0,
        open REAL DEFAULT 0,
        prev_close REAL DEFAULT 0,
        market_cap VARCHAR(50),
        pe VARCHAR(20),
        dividend VARCHAR(20),
        week_52_high REAL DEFAULT 0,
        week_52_low REAL DEFAULT 0,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS admins (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        name VARCHAR(100) NOT NULL,
        role VARCHAR(50) DEFAULT 'admin',
        created_at TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
    // 初始化默认管理员
    await db.execute(sql`
      INSERT INTO admins (username, password, name, role) 
      VALUES ('whxj', 'FF888999', '超级管理员', 'superadmin')
      ON CONFLICT DO NOTHING
    `);
    // 初始化默认股票
    await db.execute(sql`
      INSERT INTO stocks (code, name, name_en, price, change, change_percent, market, volume, turnover, high, low, open, prev_close, market_cap, pe, dividend, week_52_high, week_52_low) VALUES
      ('00700', '腾讯控股', 'Tencent', 388.20, 8.20, 2.16, '港股', '1.2亿', '46.5亿', 391.00, 382.50, 385.00, 380.00, '3.72万亿', '18.5', '0.80%', 420.00, 310.00),
      ('03690', '美团-W', 'Meituan', 128.50, -0.65, -0.50, '港股', '8500万', '10.9亿', 130.00, 127.00, 129.00, 129.15, '8023亿', '35.2', '0%', 145.00, 95.00),
      ('09988', '阿里巴巴', 'Alibaba', 82.15, 1.05, 1.29, '港股', '1.5亿', '12.3亿', 83.50, 81.20, 81.50, 81.10, '1.68万亿', '15.8', '1.20%', 95.00, 65.00),
      ('01810', '小米集团', 'Xiaomi', 18.56, 0.32, 1.75, '港股', '2.1亿', '3.9亿', 18.80, 18.30, 18.40, 18.24, '4652亿', '22.3', '0%', 21.00, 14.50),
      ('01299', '友邦保险', 'AIA', 56.80, -0.40, -0.70, '港股', '4200万', '2.4亿', 57.50, 56.50, 57.00, 57.20, '6825亿', '18.2', '1.50%', 65.00, 50.00),
      ('02318', '中国平安', 'Ping An', 42.35, 0.55, 1.32, '港股', '6800万', '2.9亿', 42.80, 41.90, 42.00, 41.80, '7523亿', '8.5', '3.20%', 50.00, 35.00)
      ON CONFLICT DO NOTHING
    `);
  }
}

export const userRouter = createRouter({
  // 用户注册
  register: publicQuery
    .input(
      z.object({
        name: z.string().min(1),
        phone: z.string().min(1),
        password: z.string().min(6),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      // 先确保表存在
      await ensureUsersTable();
      // 检查手机号是否已存在
      const existing = await db.select().from(users).where(eq(users.phone, input.phone));
      if (existing.length > 0) {
        throw new Error("手机号已注册");
      }
      // 创建用户
      const result = await db.insert(users).values({
        name: input.name,
        phone: input.phone,
        password: input.password,
      });
      const userId = Number(result[0].insertId);
      // 创建资产记录
      await db.insert(userAssets).values({
        userId,
        balance: 0,
        holdValue: 0,
        frozen: 0,
        totalProfit: 0,
        todayProfit: 0,
        points: 0,
      });
      return { id: userId, name: input.name, phone: input.phone };
    }),

  // 用户登录
  login: publicQuery
    .input(
      z.object({
        phone: z.string().min(1),
        password: z.string().min(1),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      // 先确保表存在
      await ensureUsersTable();
      const result = await db.select().from(users).where(eq(users.phone, input.phone));
      if (result.length === 0) {
        throw new Error("用户不存在");
      }
      const user = result[0];
      if (user.password !== input.password) {
        throw new Error("密码错误");
      }
      return {
        id: user.id,
        name: user.name,
        phone: user.phone,
        avatar: user.avatar,
        isRealName: !!user.isRealName,
        isBankBound: !!user.isBankBound,
      };
    }),

  // 获取用户完整资料（含资产）
  getProfile: publicQuery
    .input(z.object({ phone: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const userResult = await db.select().from(users).where(eq(users.phone, input.phone));
      if (userResult.length === 0) throw new Error("用户不存在");
      const user = userResult[0];
      const assetResult = await db.select().from(userAssets).where(eq(userAssets.userId, user.id));
      const assets = assetResult[0] || {
        balance: "0.00",
        holdValue: "0.00",
        frozen: "0.00",
        totalProfit: "0.00",
        todayProfit: "0.00",
        points: 0,
      };
      return {
        id: user.id,
        name: user.name,
        phone: user.phone,
        avatar: user.avatar || "",
        isRealName: !!user.isRealName,
        isBankBound: !!user.isBankBound,
        realNameSubmitted: !!user.realNameSubmitted,
        balance: Number(assets.balance),
        holdValue: Number(assets.holdValue),
        frozen: Number(assets.frozen),
        totalProfit: Number(assets.totalProfit),
        todayProfit: Number(assets.todayProfit),
        points: assets.points,
      };
    }),

  // 提交实名认证
  submitAuth: publicQuery
    .input(
      z.object({
        userId: z.number(),
        realName: z.string(),
        idCard: z.string(),
        frontImg: z.string().optional(),
        backImg: z.string().optional(),
        holdImg: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.insert(authSubmissions).values({
        userId: input.userId,
        realName: input.realName,
        idCard: input.idCard,
        frontImg: input.frontImg,
        backImg: input.backImg,
        holdImg: input.holdImg,
        status: "pending",
      });
      await db.update(users).set({ realNameSubmitted: true }).where(eq(users.id, input.userId));
      return { ok: true };
    }),

  // 获取银行卡列表
  getBankCards: publicQuery
    .input(z.object({ userId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db.select().from(bankCards).where(eq(bankCards.userId, input.userId));
    }),

  // 添加银行卡
  addBankCard: publicQuery
    .input(
      z.object({
        userId: z.number(),
        bank: z.string(),
        cardNo: z.string(),
        branch: z.string().optional(),
        phone: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.insert(bankCards).values({
        userId: input.userId,
        bank: input.bank,
        cardNo: input.cardNo,
        branch: input.branch,
        phone: input.phone,
        isDefault: false,
      });
      await db.update(users).set({ isBankBound: true }).where(eq(users.id, input.userId));
      return { ok: true };
    }),

  // 获取所有用户（后台用）
  getAll: publicQuery.query(async () => {
    const db = getDb();
    const allUsers = await db.select().from(users);
    const allAssets = await db.select().from(userAssets);
    const assetMap = new Map(allAssets.map(a => [a.userId, a]));

    return allUsers.map(u => {
      const assets = assetMap.get(u.id);
      return {
        id: "U" + String(u.id).padStart(5, "0"),
        dbId: u.id,
        name: u.name,
        phone: u.phone,
        balance: assets ? Number(assets.balance) : 0,
        todayProfit: assets ? Number(assets.todayProfit) : 0,
        isOnline: false,
        isRealName: !!u.isRealName,
        isBankBound: !!u.isBankBound,
        realNameSubmitted: !!u.realNameSubmitted,
        regTime: u.createdAt?.toISOString() || "-",
        avatar: u.avatar || "",
      };
    });
  }),
});
