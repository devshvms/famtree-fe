import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AuthState, LoginRequest, UserResponse, LoginResponse } from '@core/types/auth.types';
import { authApi } from '@core/api/auth.api';

interface AuthContextType extends AuthState {
  login: (credentials: LoginRequest) => Promise<void>;
  logout: () => void;
  updateUser: (user: UserResponse) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true,
  });

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('authToken');
      const userStr = localStorage.getItem('user');

      if (token && userStr) {
        try {
          const isValid = await authApi.validateToken();
          if (isValid) {
            const user = JSON.parse(userStr) as UserResponse;
            setState({
              user,
              token,
              isAuthenticated: true,
              isLoading: false,
            });
          } else {
            localStorage.removeItem('authToken');
            localStorage.removeItem('user');
            setState({
              user: null,
              token: null,
              isAuthenticated: false,
              isLoading: false,
            });
          }
        } catch {
          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
          setState({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      } else {
        setState({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    };

    initAuth();
  }, []);

  const login = async (credentials: LoginRequest) => {
    const response: LoginResponse = await authApi.login(credentials);
    
    const user: UserResponse = {
      id: response.userId,
      username: response.username,
      roles: response.roles,
      isActive: true,
      emailVerified: true,
      firstTimeLogin: false,
      tenantId: response.tenantId,
    };

    localStorage.setItem('authToken', response.token);
    localStorage.setItem('user', JSON.stringify(user));

    setState({
      user,
      token: response.token,
      isAuthenticated: true,
      isLoading: false,
    });
  };

  const logout = () => {
    authApi.logout();
    setState({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    });
  };

  const updateUser = (user: UserResponse) => {
    localStorage.setItem('user', JSON.stringify(user));
    setState((prev) => ({
      ...prev,
      user,
    }));
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
