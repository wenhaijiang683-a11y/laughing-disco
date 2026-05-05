import {
  mysqlTable,
  serial,
  varchar,
  text,
  timestamp,
  int,
  tinyint,
  decimal,
  bigint,
  json,
} from "drizzle-orm/mysql-core";

// 用户表 - 注册用户基本信息
export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  avatar: varchar("avatar", { length: 500 }),
  isRealName: tinyint("is_real_name").default(0),
  isBankBound: tinyint("is_bank_bound").default(0),
  realNameSubmitted: tinyint("real_name_submitted").default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// 用户资产表
export const userAssets = mysqlTable("user_assets", {
  id: serial("id").primaryKey(),
  userId: bigint("user_id", { mode: "number", unsigned: true }).notNull().references(() => users.id),
  balance: decimal("balance", { precision: 18, scale: 2 }).default("0.00"),
  holdValue: decimal("hold_value", { precision: 18, scale: 2 }).default("0.00"),
  frozen: decimal("frozen", { precision: 18, scale: 2 }).default("0.00"),
  totalProfit: decimal("total_profit", { precision: 18, scale: 2 }).default("0.00"),
  todayProfit: decimal("today_profit", { precision: 18, scale: 2 }).default("0.00"),
  points: int("points").default(0),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// 实名认证提交表
export const authSubmissions = mysqlTable("auth_submissions", {
  id: serial("id").primaryKey(),
  userId: bigint("user_id", { mode: "number", unsigned: true }).notNull().references(() => users.id),
  realName: varchar("real_name", { length: 100 }),
  idCard: varchar("id_card", { length: 50 }),
  frontImg: text("front_img"),
  backImg: text("back_img"),
  holdImg: text("hold_img"),
  status: varchar("status", { length: 20 }).default("pending"), // pending, approved, rejected
  rejectReason: varchar("reject_reason", { length: 255 }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// 银行卡表
export const bankCards = mysqlTable("bank_cards", {
  id: serial("id").primaryKey(),
  userId: bigint("user_id", { mode: "number", unsigned: true }).notNull().references(() => users.id),
  bank: varchar("bank", { length: 100 }).notNull(),
  cardNo: varchar("card_no", { length: 50 }).notNull(),
  branch: varchar("branch", { length: 200 }),
  phone: varchar("phone", { length: 20 }),
  isDefault: tinyint("is_default").default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// 充值记录表
export const rechargeRecords = mysqlTable("recharge_records", {
  id: serial("id").primaryKey(),
  userId: bigint("user_id", { mode: "number", unsigned: true }).notNull().references(() => users.id),
  amount: decimal("amount", { precision: 18, scale: 2 }).notNull(),
  method: varchar("method", { length: 255 }).notNull(),
  status: varchar("status", { length: 20 }).default("pending"), // pending, approved, rejected
  rejectReason: varchar("reject_reason", { length: 255 }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// 提现记录表
export const withdrawRecords = mysqlTable("withdraw_records", {
  id: serial("id").primaryKey(),
  userId: bigint("user_id", { mode: "number", unsigned: true }).notNull().references(() => users.id),
  amount: decimal("amount", { precision: 18, scale: 2 }).notNull(),
  bank: varchar("bank", { length: 255 }).notNull(),
  status: varchar("status", { length: 20 }).default("pending"), // pending, approved, rejected
  rejectReason: varchar("reject_reason", { length: 255 }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// 股票表（管理员可配置）
export const stocks = mysqlTable("stocks", {
  id: serial("id").primaryKey(),
  code: varchar("code", { length: 20 }).notNull().unique(),
  name: varchar("name", { length: 100 }).notNull(),
  nameEn: varchar("name_en", { length: 100 }),
  price: decimal("price", { precision: 18, scale: 2 }).default("0.00"),
  change: decimal("change", { precision: 18, scale: 2 }).default("0.00"),
  changePercent: decimal("change_percent", { precision: 10, scale: 2 }).default("0.00"),
  market: varchar("market", { length: 50 }).default("港股"),
  volume: varchar("volume", { length: 50 }),
  turnover: varchar("turnover", { length: 50 }),
  high: decimal("high", { precision: 18, scale: 2 }).default("0.00"),
  low: decimal("low", { precision: 18, scale: 2 }).default("0.00"),
  open: decimal("open", { precision: 18, scale: 2 }).default("0.00"),
  prevClose: decimal("prev_close", { precision: 18, scale: 2 }).default("0.00"),
  marketCap: varchar("market_cap", { length: 50 }),
  pe: varchar("pe", { length: 20 }),
  dividend: varchar("dividend", { length: 20 }),
  week52High: decimal("week_52_high", { precision: 18, scale: 2 }).default("0.00"),
  week52Low: decimal("week_52_low", { precision: 18, scale: 2 }).default("0.00"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// 管理员表
export const admins = mysqlTable("admins", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 50 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  role: varchar("role", { length: 50 }).default("admin"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
