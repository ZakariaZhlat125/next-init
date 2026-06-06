import {
  AuthResponse,
  LoginCredentials,
  RegisterData,
  CompanyRegisterData,
  ForgotPasswordData,
  ResetPasswordData,
  User,
} from '@/types/auth';

const mockUser: User = {
  id: '1',
  email: 'demo@nexus.dev',
  name: 'Demo User',
  roles: ['user'],
  permissions: [],
};

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockAuthApi = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    await delay(500);
    if (credentials.email === 'demo@nexus.dev' && credentials.password === 'demo123') {
      return {
        success: true,
        message: 'Login successful',
        data: {
          user: mockUser,
          accessToken: 'mock-access-token-' + Date.now(),
          refreshToken: 'mock-refresh-token-' + Date.now(),
        },
      };
    }
    throw new Error('Invalid credentials');
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    await delay(500);
    return {
      success: true,
      message: 'Registration successful',
      data: {
        user: { ...mockUser, email: data.email, name: data.name },
        accessToken: 'mock-access-token-' + Date.now(),
        refreshToken: 'mock-refresh-token-' + Date.now(),
      },
    };
  },

  async registerCompany(data: CompanyRegisterData): Promise<AuthResponse> {
    await delay(500);
    return {
      success: true,
      message: 'Company registration successful',
      data: {
        user: { ...mockUser, email: data.email, name: data.name },
        accessToken: 'mock-access-token-' + Date.now(),
        refreshToken: 'mock-refresh-token-' + Date.now(),
      },
    };
  },

  async logout(): Promise<void> {
    await delay(200);
  },

  async forgotPassword(data: ForgotPasswordData): Promise<{ message?: string }> {
    await delay(500);
    return { message: `Password reset link sent to ${data.email}` };
  },

  async resetPassword(data: ResetPasswordData): Promise<{ message: string }> {
    await delay(500);
    return { message: 'Password has been reset successfully' };
  },

  async refreshToken(refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> {
    await delay(200);
    return {
      accessToken: 'mock-access-token-' + Date.now(),
      refreshToken: 'mock-refresh-token-' + Date.now(),
    };
  },

  async getCurrentUser(): Promise<User> {
    await delay(200);
    return mockUser;
  },
};

export default mockAuthApi;
