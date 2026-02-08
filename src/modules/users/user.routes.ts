import { Router } from 'express';
import {
  requireAdmin,
  requireAuth,
  requireSelfOrAdmin,
} from '../../middlewares/access.middleware.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import {
  blockUser,
  getUserById,
  getUsers,
  loginUser,
  registerUser,
} from './user.controller.js';

export const userRouter = Router();

userRouter.post('/auth/register', registerUser);

userRouter.post('/auth/login', loginUser);

userRouter.get(
  '/users/:id',
  authMiddleware,
  requireAuth,
  requireSelfOrAdmin,
  getUserById,
);

userRouter.get('/users', authMiddleware, requireAdmin, getUsers);

userRouter.patch(
  '/users/:id/block',
  authMiddleware,
  requireSelfOrAdmin,
  blockUser,
);
