import { User } from '../types/user.types';

let users: User[] = [
  { id: "user1", username: 'john_doe', email: 'john@example.com', name: 'John Doe', age: 30 },
  { id: "user2", username: 'jane_smith', email: 'jane@example.com', name: 'Jane Smith', age: 25 },
];

export const getAllUsers = (): User[] => users;

export const getUserById = (id: string): User | undefined =>
  users.find(u => u.id === id);

export const addUser = (user: User): void => {
  users.push(user);
};

export const updateUser = (id: string, updatedUser: User): void => {
  const index = users.findIndex(u => u.id === id);
  if (index !== -1) users[index] = updatedUser;
};

export const deleteUser = (id: string): void => {
  users = users.filter(u => u.id !== id);
};

export const findUserByEmail = (email: string): User | undefined =>
  users.find(u => u.email === email);

export const findUserByUsername = (username: string): User | undefined =>
  users.find(u => u.username === username);

export const findUserById = (id: string): User | undefined =>
  users.find(u => u.id === id);
