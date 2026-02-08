import { Request, Response } from 'express';
import { loginSchema, registerSchema } from './user.schema.js';
import { UserService } from './user.service.js';

const service = new UserService();

export async function registerUser(req: Request, res: Response) {
  const parsed = registerSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json(parsed.error.format());
  }

  try {
    const user = await service.register(parsed.data);
    return res.status(201).json(user);
  } catch (err) {
    if ((err as Error).message === 'EMAIL_EXISTS') {
      return res.status(409).json({ message: 'Email already exists' });
    }
    console.log(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

export async function loginUser(req: Request, res: Response) {
  const parsed = loginSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json(parsed.error.format());
  }

  try {
    const result = await service.login(parsed.data);
    return res.json(result);
  } catch (err) {
    const message = (err as Error).message;

    if (message === 'INVALID_CREDENTIALS') {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    if (message === 'USER_BLOCKED') {
      return res.status(403).json({ message: 'User is blocked' });
    }

    return res.status(500).json({ message: 'Internal server error' });
  }
}

export async function getUserById(req: Request, res: Response) {
  const { id } = req.params;

  try {
    const user = await service.getById(id);
    return res.json(user);
  } catch (err) {
    if ((err as Error).message === 'USER_NOT_FOUND') {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(500).json({ message: 'Internal server error' });
  }
}

export async function getUsers(req: Request, res: Response) {
  try {
    const users = await service.getAll();
    return res.json(users);
  } catch {
    return res.status(500).json({ message: 'Internal server error' });
  }
}

export async function blockUser(req: Request, res: Response) {
  const { id } = req.params;

  try {
    const result = await service.blockUser(id);
    return res.json({
      id: result.id,
      isActive: result.isActive,
    });
  } catch (err) {
    if ((err as Error).message === 'USER_NOT_FOUND') {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(500).json({ message: 'Internal server error' });
  }
}
