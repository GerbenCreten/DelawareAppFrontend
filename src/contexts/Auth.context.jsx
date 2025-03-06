import {
    createContext,
    useState,
    useCallback,
    useMemo,
    useEffect,
  } from 'react';
  import useSWRMutation from 'swr/mutation';
  import * as api from '../api';
  
  export const JWT_TOKEN_KEY = 'jwtToken';
  export const AuthContext = createContext();
  
  export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem(JWT_TOKEN_KEY));
    const [user, setUser] = useState(null);
  
    const {
      isMutating: loginLoading,
      error: loginError,
      trigger: doLogin,
    } = useSWRMutation('auth/login', api.post);

    // Fetch user data when token changes
    useEffect(() => {
      if (token) {
        // later echt profiel toevoegen
        setUser({ email: "user@example.com" }); // Placeholder
      } else {
        setUser(null);
      }
    }, [token]);

    const setSession = useCallback(
      (token) => {
        console.log("setting token", token);
        setToken(token);
        localStorage.setItem(JWT_TOKEN_KEY, token);
      },
      [],
    );
  
    const login = useCallback(
      async (email, password) => {
        try {
          const { token } = await doLogin({
            email,
            password,
          });
  
          setSession(token);
          return true;
        } catch (error) {
          console.error(error);
          return false;
        }
      },
      [doLogin, setSession],
    );
    
    const logout = useCallback(() => {
      setToken(null);
      localStorage.removeItem(JWT_TOKEN_KEY);
    }, []);
  
    const value = useMemo(
      () => ({
        user,
        error: loginError,
        loading: loginLoading,
        isAuthed: Boolean(token),
        login,
        logout,
      }),
      [token, user, loginError, loginLoading, login, logout],
    );
  
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
  };
