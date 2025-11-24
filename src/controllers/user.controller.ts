import { Request, Response } from 'express';
import * as service from '../services/user.service';

export const getAllUsers = (req: Request, res: Response) => {
  res.json(service.getUsers());
};

export const getUserById = (req: Request, res: Response) => {
  const user = service.getUser(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
};

export const createUser = (req: Request, res: Response) => {
  const user = service.createUser(req.body);
  if (!user) return res.status(409).json({ error: 'User already exists or invalid data' });
  res.status(201).json(user);
};

export const updateUser = (req: Request, res: Response) => {
  const user = service.updateUser(req.params.id, req.body);
  if (!user) return res.status(404).json({ error: 'User not found or conflict' });
  res.json(user);
};

export const deleteUser = (req: Request, res: Response) => {
  const success = service.removeUser(req.params.id);
  if (!success) return res.status(404).json({ error: 'User not found' });
  res.status(204).send();
};
