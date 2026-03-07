import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'src/prisma/schema.prisma',
  migrations: {
    path: 'src/prisma/migrations',
    seed: 'ts-node --compiler-options {"module":"commonjs"} src/prisma/seeds/superuser.seed.ts',
  },
  datasource: {
    url: process.env['DATABASE_URL'],
  },
});
