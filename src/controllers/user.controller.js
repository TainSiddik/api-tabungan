import { getAllUsers } from '../services/user.service.js';

export const allUsers = async (req, res) => {
  try {
    const users = await getAllUsers();
    res.status(200).json({
      status: 'Success',
      message: 'Get All Data Users Success',
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      status: 'Error',
      message: 'Internal server error',
    });
  }
};
