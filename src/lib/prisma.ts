import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'

const prismaClientSingleton = () => {
  const connectionString = process.env.DATABASE_URL;

  // Si no hay URL, devolvemos cliente vacío para no romper el build
  if (!connectionString) return new PrismaClient();

  const pool = new Pool({ connectionString });
  const adapter = new PrismaPg(pool);

  // En Prisma 7, el adaptador se pasa así:
  return new PrismaClient({ adapter });
}

declare global {
  var prisma: undefined | ReturnType<typeof prismaClientSingleton>
}

const prisma = globalThis.prisma ?? prismaClientSingleton();

export default prisma;

if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma;