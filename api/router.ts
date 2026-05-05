import { createRouter, publicQuery } from "./middleware";
import { userRouter } from "./routers/user";
import { financeRouter } from "./routers/finance";
import { adminRouter } from "./routers/admin";
import { stockRouter } from "./routers/stock";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  user: userRouter,
  finance: financeRouter,
  admin: adminRouter,
  stock: stockRouter,
});

export type AppRouter = typeof appRouter;
