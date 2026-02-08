import { NextFunction, Request, Response } from 'express';

export function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (!req.user) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }

  next();
}

export function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (req.user?.role !== 'admin') {
    res.status(403).json({ message: 'Forbidden' });
    return;
  }

  next();
}

export function requireSelfOrAdmin(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const currentUser = req.user;
  const targetUserId = req.params.id;

  if (!currentUser) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }

  if (currentUser.role === 'admin' || currentUser.userId === targetUserId) {
    next();
    return;
  }

  res.status(403).json({ message: 'Forbidden' });
}
