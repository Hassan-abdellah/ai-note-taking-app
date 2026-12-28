import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schemas";

const url = process.env.DATABASE_URL;

if (!url) throw new Error("DB URL is not set");
export const db = drizzle({ client: neon(url), schema });
