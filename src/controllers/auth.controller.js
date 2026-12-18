import { userRegister } from '../services/auth.service.js';

export const register = async (req, res) => {
  try {
    const { username, password, hp } = req.body;
    const regist = await userRegister({ username, password, hp });
    res.status(201).json({
      status: 'Success',
      message: 'Register Successfully !',
      data: regist,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: 'Error',
      message: 'Internal server error',
    });
  }
};
