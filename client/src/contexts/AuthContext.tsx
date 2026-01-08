import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { login as apiLogin, register as apiRegister, getAuthConfig } from "../api/auth";
import { User } from "@shared/types/user";

type AuthStrategy = 'email' | 'pythagora_oauth' | 'google_oauth' | 'multi_oauth';

type OAuthProvider = {
  name: string;
  authorizeUrl: string;
  clientId: string;
  scope: string;
  icon?: string;
};

type AuthConfig = {
  strategy: AuthStrategy;
  oauth?: {
    [key: string]: OAuthProvider;
  };
};

type AuthContextType = {
  isAuthenticated: boolean;
  user: User | null;
  authStrategy: AuthStrategy | null;
  authConfig: AuthConfig | null;
  login: (email: string, password: string) => Promise<void>;
  loginWithOAuth: (provider?: string) => void;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setAuthData: (accessToken: string, refreshToken: string, userData: User) => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const auth = !!localStorage.getItem("accessToken");
    console.log('🔐 [DEBUG] AuthContext: Initial authentication check:', {
      hasAccessToken: !!localStorage.getItem("accessToken"),
      hasRefreshToken: !!localStorage.getItem("refreshToken"),
      hasUserData: !!localStorage.getItem("userData"),
      initialAuthState: auth
    });
    return auth;
  });
  const [user, setUser] = useState<User | null>(() => {
    const userData = localStorage.getItem("userData");
    const parsedUser = userData ? JSON.parse(userData) : null;
    console.log('👤 [DEBUG] AuthContext: Initial user data:', {
      hasUserData: !!userData,
      userEmail: parsedUser?.email,
      userRole: parsedUser?.role
    });
    return parsedUser;
  });
  const [authConfig, setAuthConfig] = useState<AuthConfig | null>(null);
  const [authStrategy, setAuthStrategy] = useState<AuthStrategy | null>(null);

  useEffect(() => {
    const fetchAuthConfig = async () => {
      try {
        const config = await getAuthConfig();
        setAuthConfig(config);
        setAuthStrategy(config.strategy);
      } catch (error) {
        console.error('Failed to fetch auth config:', error);
        setAuthStrategy('email');
      }
    };
    fetchAuthConfig();
  }, []);

  const setAuthData = (accessToken: string, refreshToken: string, userData: User) => {
    console.log('🔐 [DEBUG] setAuthData called:', {
      hasAccessToken: !!accessToken,
      hasRefreshToken: !!refreshToken,
      hasUserData: !!userData,
      userEmail: userData?.email
    });

    if (accessToken || refreshToken) {
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("userData", JSON.stringify(userData));
      setUser(userData);
      setIsAuthenticated(true);
      console.log('✅ [DEBUG] setAuthData: Successfully set authentication data');
    } else {
      console.error('🚫 [DEBUG] setAuthData: No tokens provided');
      throw new Error('Neither refreshToken nor accessToken was returned.');
    }
  };

  const resetAuth = () => {
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userData");
    setUser(null);
    setIsAuthenticated(false);
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await apiLogin(email, password);
      const { accessToken, refreshToken, ...userData } = response;
      setAuthData(accessToken, refreshToken, userData);
    } catch (error) {
      resetAuth();
      throw new Error((error as any)?.message || 'Login failed');
    }
  };

  const register = async (email: string, password: string) => {
    try {
      const response = await apiRegister(email, password);
      const { accessToken, refreshToken, ...userData } = response;
      setAuthData(accessToken, refreshToken, userData);
    } catch (error) {
      resetAuth();
      throw new Error((error as any)?.message || 'Registration failed');
    }
  };

  const loginWithOAuth = (provider = 'default') => {
    if (!authConfig?.oauth) {
      throw new Error('OAuth not configured');
    }

    // Handle single OAuth provider (backward compatibility)
    if (authConfig.strategy === 'pythagora_oauth' || authConfig.strategy === 'google_oauth') {
      const oauthConfig = authConfig.oauth as any;
      const { authorizeUrl, clientId, scope } = oauthConfig;

      const redirectUri = `${window.location.origin}/login`;
      const state = Math.random().toString(36).substring(7);

      const params = new URLSearchParams({
        response_type: 'code',
        client_id: clientId,
        redirect_uri: redirectUri,
        scope: scope,
        state: state
      });

      if (authConfig.strategy === 'google_oauth') {
        params.set('access_type', 'offline');
        params.set('prompt', 'consent');
      }

      window.location.href = `${authorizeUrl}?${params.toString()}`;
      return;
    }

    // Handle multiple OAuth providers
    const oauthProvider = authConfig.oauth[provider];
    if (!oauthProvider) {
      throw new Error(`OAuth provider '${provider}' not configured`);
    }

    const { authorizeUrl, clientId, scope } = oauthProvider;
    const redirectUri = `${window.location.origin}/login`;
    const state = `${provider}:${Math.random().toString(36).substring(7)}`;

    const params = new URLSearchParams({
      response_type: 'code',
      client_id: clientId,
      redirect_uri: redirectUri,
      scope: scope,
      state: state
    });

    // Google-specific parameters
    if (provider === 'google') {
      params.set('access_type', 'offline');
      params.set('prompt', 'consent');
    }

    window.location.href = `${authorizeUrl}?${params.toString()}`;
  };

  const logout = () => {
    resetAuth();
    window.location.reload();
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      authStrategy,
      authConfig,
      login,
      loginWithOAuth,
      register,
      logout,
      setAuthData
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
