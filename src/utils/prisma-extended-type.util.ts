import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from 'generated/prisma/client';
import { pagination } from 'prisma-extension-pagination';
import "dotenv/config"

const configService = new ConfigService();
const connectionString = configService.get('DATABASE_URL');

function createPrismaClientInstance(connectionString: string) {
  const adapter = new PrismaPg({ connectionString });
  return new PrismaClient({ adapter }).$extends(
    pagination({
      pages: {
        limit: 10,
      },
    }),
  );
}

export const prismaClientInstanceWithPagination =
  createPrismaClientInstance(connectionString);

export type PrismaServiceInferedTypeFromInstance =
  typeof prismaClientInstanceWithPagination;
