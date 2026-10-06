
// "use client";

// import {
//   createContext,
//   useCallback,
//   useContext,
//   useEffect,
//   useMemo,
//   useState,
//   type ReactNode,
// } from "react";

// import {
//   getMe,
//   login as loginRequest,
//   logout as logoutRequest,
//   refresh as refreshRequest,
//   register as registerRequest,
// } from "../lib/api/auth";

// import type {
//   LoginInput,
//   RegisterInput,
//   User,
// } from "../types/auth";

// interface AuthContextValue {
//   user: User | null;
//   accessToken: string | null;
//   isAuthenticated: boolean;
//   isLoading: boolean;
//   login: (input: LoginInput) => Promise<User>;
//   register: (input: RegisterInput) => Promise<User>;
//   logout: () => Promise<void>;
//   refreshSession: () => Promise<string | null>;
// }

// const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// const ACCESS_TOKEN_KEY = "accessToken";

// interface AuthProviderProps {
//   children: ReactNode;
// }

// export function AuthProvider({ children }: AuthProviderProps) {
//   const [user, setUser] = useState<User | null>(null);
//   const [accessToken, setAccessToken] = useState<string | null>(null);
//   const [isLoading, setIsLoading] = useState(true);

//   const persistAccessToken = useCallback((token: string | null) => {
//     setAccessToken(token);

//     if (typeof window !== "undefined") {
//       if (token) {
//         localStorage.setItem(ACCESS_TOKEN_KEY, token);
//       } else {
//         localStorage.removeItem(ACCESS_TOKEN_KEY);
//       }
//     }
//   }, []);

//   const refreshSession = useCallback(async () => {
//     try {
//       const response = await refreshRequest();

//       const token = response.data.accessToken;

//       persistAccessToken(token);

//       const meResponse = await getMe(token);

//       setUser(meResponse.data.user);

//       return token;
//     } catch {
//       persistAccessToken(null);
//       setUser(null);

//       return null;
//     }
//   }, [persistAccessToken]);

//   const login = useCallback(
//     async (input: LoginInput) => {
//       const response = await loginRequest(input);

//       const token = response.data.accessToken;

//       persistAccessToken(token);
//       setUser(response.data.user);

//       return response.data.user;
//     },
//     [persistAccessToken],
//   );

//   const register = useCallback(
//     async (input: RegisterInput) => {
//       const response = await registerRequest(input);

//       const token = response.data.accessToken;

//       persistAccessToken(token);
//       setUser(response.data.user);

//       return response.data.user;
//     },
//     [persistAccessToken],
//   );

//   const logout = useCallback(async () => {
//     try {
//       await logoutRequest();
//     } finally {
//       persistAccessToken(null);
//       setUser(null);
//     }
//   }, [persistAccessToken]);

//   useEffect(() => {
//     const initializeAuth = async () => {
//       await refreshSession();
//       setIsLoading(false);
//     };

//     void initializeAuth();
//   }, [refreshSession]);

//   const value = useMemo<AuthContextValue>(
//     () => ({
//       user,
//       accessToken,
//       isAuthenticated: Boolean(user && accessToken),
//       isLoading,
//       login,
//       register,
//       logout,
//       refreshSession,
//     }),
//     [
//       user,
//       accessToken,
//       isLoading,
//       login,
//       register,
//       logout,
//       refreshSession,
//     ],
//   );

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth(): AuthContextValue {
//   const context = useContext(AuthContext);

//   if (!context) {
//     throw new Error("useAuth must be used inside AuthProvider");
//   }

//   return context;
// }

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  getMe,
  login as loginRequest,
  logout as logoutRequest,
  refresh as refreshRequest,
  register as registerRequest,
} from "../lib/api/auth";

import type {
  LoginInput,
  RegisterInput,
  User,
} from "../types/auth";

interface AuthContextValue {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (input: LoginInput) => Promise<User>;
  register: (input: RegisterInput) => Promise<User>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const ACCESS_TOKEN_KEY = "accessToken";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const persistAccessToken = useCallback((token: string | null) => {
    setAccessToken(token);

    if (typeof window !== "undefined") {
      if (token) {
        localStorage.setItem(ACCESS_TOKEN_KEY, token);
      } else {
        localStorage.removeItem(ACCESS_TOKEN_KEY);
      }
    }
  }, []);

  const refreshSession = useCallback(async () => {
    try {
      const response = await refreshRequest();

      const token = response.data.accessToken;

      persistAccessToken(token);

      const meResponse = await getMe(token);

      setUser(meResponse.data.user);

      return token;
    } catch {
      persistAccessToken(null);
      setUser(null);

      return null;
    }
  }, [persistAccessToken]);

  const login = useCallback(
    async (input: LoginInput) => {
      const response = await loginRequest(input);

      const token = response.data.accessToken;

      persistAccessToken(token);
      setUser(response.data.user);

      return response.data.user;
    },
    [persistAccessToken],
  );

  const register = useCallback(
    async (input: RegisterInput) => {
      const response = await registerRequest(input);

      const token = response.data.accessToken;

      persistAccessToken(token);
      setUser(response.data.user);

      return response.data.user;
    },
    [persistAccessToken],
  );

  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } catch {
      // Server call fail hole-o user ke logout korei debo
    } finally {
      persistAccessToken(null);
      setUser(null);

      // Full reload: AdminGuard-er /login redirect-er age-i home-e jabe,
      // ar React Query/in-memory sob cache clean hobe
      if (typeof window !== "undefined") {
        window.location.replace("/");
      }
    }
  }, [persistAccessToken]);

  useEffect(() => {
    const initializeAuth = async () => {
      await refreshSession();
      setIsLoading(false);
    };

    void initializeAuth();
  }, [refreshSession]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      accessToken,
      isAuthenticated: Boolean(user && accessToken),
      isLoading,
      login,
      register,
      logout,
      refreshSession,
    }),
    [
      user,
      accessToken,
      isLoading,
      login,
      register,
      logout,
      refreshSession,
    ],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}