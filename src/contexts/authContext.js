"use client";
import { createContext, useContext, useReducer, useEffect } from "react";
import { useRouter } from "next/navigation";

function parseJwt(token) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join(""),
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

function getRoleFromToken(token) {
  const payload = parseJwt(token);
  if (!payload) return null;
  if (payload.roles) {
    if (typeof payload.roles === "object" && payload.roles.roleName) {
      return payload.roles.roleName;
    }
    if (typeof payload.roles === "string") {
      return payload.roles.replace("ROLE_", "");
    }

    if (Array.isArray(payload.roles) && payload.roles.length > 0) {
      const role = payload.roles[0];
      const roleStr =
        typeof role === "string" ? role : role.authority || role.roleName || "";
      return roleStr.replace("ROLE_", "");
    }
  }
  if (payload.role) return payload.role.replace("ROLE_", "");
  return null;
}

const initialState = {
  token: null,
  expiresIn: null,
  isAuthenticated: false,
  role: null, // "EMPLOYEE" or "CUSTOMER"
};

export const authAction = {
  LOGIN: "LOGIN",
  LOGOUT: "LOGOUT",
};

const authContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case authAction.LOGIN:
      localStorage.setItem("token", action.payload.token);
      return {
        ...state,
        token: action.payload.token,
        expiresIn: action.payload.expiresIn,
        isAuthenticated: true,
        role: getRoleFromToken(action.payload.token),
      };
    case authAction.LOGOUT:
      localStorage.removeItem("token");
      const router = useRouter();
      router.push("/");
      return { ...initialState };
    default:
      return state;
  }
};

const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      dispatch({ type: authAction.LOGIN, payload: { token } });
    }
  }, []);

  return (
    <authContext.Provider value={{ state, dispatch }}>
      {children}
    </authContext.Provider>
  );
};

const useAuth = () => {
  const context = useContext(authContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export { AuthProvider, useAuth };
