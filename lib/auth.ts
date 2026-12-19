// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import 'dotenv/config';
import { betterAuth } from "better-auth";
import { Pool } from 'pg';

export const auth = betterAuth({
    database: new Pool({
      connectionString: process.env.DATABASE_URL
    }),

    emailAndPassword: {
      enabled: true
    }
});