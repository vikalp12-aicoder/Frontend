// src/app/models/notification.model.ts
export interface Notification {
  id?: number;
  userId?: number;
  message: string;
  status: string;
  response?: string;
  createdAt?: Date;
}
