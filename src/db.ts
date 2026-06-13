import { randomUUID } from "node:crypto";

export type User = { id: string; name: string; created_at: number };

const store = new Map<string, User>();

/**
 * Create a new user. IDs are always UUIDs so that record counts are
 * not leakable through the /users/:id endpoint surface.
 */
export async function createUser(input: { name: string }): Promise<User> {
  const user: User = {
    id: randomUUID(),
    name: input.name,
    created_at: Date.now(),
  };
  store.set(user.id, user);
  return user;
}

export async function getUser(id: string): Promise<User | null> {
  return store.get(id) ?? null;
}
