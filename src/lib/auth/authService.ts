import type { AuthResult, LoginCredentials } from "./types";

/**
 * AuthService interface — swap mock for real REST client later.
 * Future: implement RestAuthService that calls your backend endpoints.
 */
export interface AuthService {
  login(credentials: LoginCredentials): Promise<AuthResult>;
  logout(): Promise<void>;
}

class MockAuthService implements AuthService {
  async login({ identifier, password }: LoginCredentials): Promise<AuthResult> {
    await new Promise((r) => setTimeout(r, 800));
    if (!identifier || !password) {
      throw new Error("Missing credentials");
    }
    return {
      user: { id: "demo-1", email: identifier, name: "Demo User" },
      token: "mock-token",
    };
  }

  async logout(): Promise<void> {
    await new Promise((r) => setTimeout(r, 200));
  }
}

// Single instance — replace with RestAuthService when REST services are ready.
export const authService: AuthService = new MockAuthService();
