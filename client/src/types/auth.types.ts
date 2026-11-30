export type UserRole = "admin" | "customer";

export interface AuthUser {
  id: string;
  username: string;
  email?: string; // the seeded admin has no email
  role: UserRole;
}

export interface AuthSession {
  accessToken: string;
  user: AuthUser;
}

export interface LoginPayload {
  identifier: string; // email or username
  password: string;
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
}
