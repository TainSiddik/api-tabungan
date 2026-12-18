import { prisma } from '../lib/prisma.js';

export const getAllUsers = async () => {
  const users = await prisma.user.findMany({
    where: {
      role: 'User',
    },
    select: {
      id: true,
      username: true,
      hp: true,
    },
  });
  return users.map((user) => ({
    ...user,
    id: user.id.toString(),
  }));
};
