import { CreateUserDto, UpdateUserDto } from '../dots/user.dto';
import { User } from '../types/user.types';
import * as repo from '../repositories/user.repository';

export const getUsers = (): User[] => repo.getAllUsers();

export const getUser = (id: string): User | undefined => repo.getUserById(id);

export const createUser = (dto: CreateUserDto): User | null => {
  if (repo.findUserById(dto.id) || repo.findUserByEmail(dto.email) || repo.findUserByUsername(dto.username)) {
    return null;
  }

  const newUser: User = {
    id: dto.id,
    username: dto.username,
    email: dto.email,
    name: dto.name,
    age: dto.age || null,
  };

  repo.addUser(newUser);
  return newUser;
};

export const updateUser = (id: string, dto: UpdateUserDto): User | null => {
  const existing = repo.getUserById(id);
  if (!existing) return null;

  if (repo.findUserByEmail(dto.email) && repo.findUserByEmail(dto.email)?.id !== id) return null;
  if (repo.findUserByUsername(dto.username) && repo.findUserByUsername(dto.username)?.id !== id) return null;

  const updatedUser: User = {
    id,
    username: dto.username,
    email: dto.email,
    name: dto.name,
    age: dto.age ?? existing.age,
  };

  repo.updateUser(id, updatedUser);
  return updatedUser;
};

export const removeUser = (id: string): boolean => {
  const existing = repo.getUserById(id);
  if (!existing) return false;
  repo.deleteUser(id);
  return true;
};
