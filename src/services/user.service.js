import { prisma } from '../lib/prisma.js';

export const getAllUsers = async () => {
  const users = await prisma.user.findMany();
  return users;
};
