import 'dotenv/config';
import { definePrismaConfig } from 'prisma/config';
import { defineConfig } from '@prisma/orm-sqlite/config';

export default definePrismaConfig({
  orm: defineConfig({
    contract: './prisma/contract.prisma',
    db: {
      connection: process.env.DATABASE_URL || 'file:./dev.db',
    },
  }),
});
