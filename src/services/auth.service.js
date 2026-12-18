import { prisma } from '../lib/prisma.js';
import bcrypt from 'bcrypt';

export const userRegister = async ({ username, password, hp }) => {
  // Check if username already exists
  const existingUsername = await prisma.user.findUnique({
    where: { username },
  });
  if (existingUsername) {
    throw new Error('Username is exist !');
  }

  // Check if phone number already exists
  const existingHp = await prisma.user.findUnique({
    where: { hp },
  });
  if (existingHp) {
    throw new Error('Phone Number is exist !');
  }

  // Hash the password
  const hasPassword = await bcrypt.hash(password, 10);

  //   create new user
  const user = await prisma.user.create({
    data: {
      username,
      password: hasPassword,
      hp,
    },
    select: {
      id: true,
      username: true,
      password: true,
      hp: true,
    },
  });

  //   Return user data
  return {
    ...user,
    id: user.id.toString(),
  };
};
