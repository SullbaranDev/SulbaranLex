import { defineConfig } from '@prisma/config';
import * as dotenv from 'dotenv'

dotenv.config()

// ⚠️ No lanzar error aquí - Prisma CLI necesita cargar este archivo
// La validación de DATABASE_URL se hace en runtime, no en build time
const databaseUrl = process.env.DATABASE_URL || '';

export default defineConfig({
  migrations: {
    seed: 'node --loader ts-node/esm ./prisma/seed.ts',
  },
  datasource: {
    url: databaseUrl,
  },
});