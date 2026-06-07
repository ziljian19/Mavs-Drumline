/* eslint-disable @typescript-eslint/no-explicit-any */
// PrismaClient types fully available after `prisma generate`
import * as PrismaModule from "@prisma/client";

const PrismaClient = (PrismaModule as any).PrismaClient ?? (PrismaModule as any).default?.PrismaClient;

const globalForPrisma = globalThis as unknown as { prisma: any };

export const prisma: any = globalForPrisma.prisma ?? new PrismaClient({ log: ["query"] });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
