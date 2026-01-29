import { User } from "./User.js";

export function createUser(type, id, name) {
  return new User(id, name, type);
}
