// src/app/models/user.model.ts
export interface User {
  id?: number;           // Optional because backend auto-generates it
  username: string;
  email: string;
  createdAt?: Date;      // Optional field (set by backend)
}
