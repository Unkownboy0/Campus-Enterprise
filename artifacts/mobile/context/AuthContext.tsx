import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export type UserRole = "student" | "faculty" | "hod" | "admin";

export interface StudentUser {
  id: string;
  name: string;
  email: string;
  role: "student";
  registerNumber: string;
  department: string;
  course: string;
  semester: number;
  section: string;
  batch: string;
  phone: string;
  parentPhone: string;
  cgpa: string;
  avatar: string;
}

export interface FacultyUser {
  id: string;
  name: string;
  email: string;
  role: "faculty";
  employeeId: string;
  department: string;
  designation: string;
  subjects: string[];
  phone: string;
  avatar: string;
}

export interface HodUser {
  id: string;
  name: string;
  email: string;
  role: "hod";
  employeeId: string;
  department: string;
  phone: string;
  avatar: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "admin";
  employeeId: string;
  phone: string;
  avatar: string;
}

export type AppUser = StudentUser | FacultyUser | HodUser | AdminUser;

interface AuthContextType {
  user: AppUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
}

const DEMO_ACCOUNTS: Record<string, { password: string; user: AppUser }> = {
  "student@aec.edu": {
    password: "aec123",
    user: {
      id: "S001",
      name: "Arjun Kumar M",
      email: "student@aec.edu",
      role: "student",
      registerNumber: "22CS001",
      department: "Computer Science and Engineering",
      course: "B.E. CSE",
      semester: 5,
      section: "A",
      batch: "2022-2026",
      phone: "9876543210",
      parentPhone: "9876543211",
      cgpa: "8.4",
      avatar: "AK",
    },
  },
  "faculty@aec.edu": {
    password: "aec123",
    user: {
      id: "F001",
      name: "Dr. Priya Sharma",
      email: "faculty@aec.edu",
      role: "faculty",
      employeeId: "FAC001",
      department: "Computer Science and Engineering",
      designation: "Associate Professor",
      subjects: ["Data Structures", "Computer Networks", "DBMS"],
      phone: "9876543220",
      avatar: "PS",
    },
  },
  "hod@aec.edu": {
    password: "aec123",
    user: {
      id: "H001",
      name: "Dr. Rajesh Kumar",
      email: "hod@aec.edu",
      role: "hod",
      employeeId: "HOD001",
      department: "Computer Science and Engineering",
      phone: "9876543230",
      avatar: "RK",
    },
  },
  "admin@aec.edu": {
    password: "aec123",
    user: {
      id: "A001",
      name: "Mr. S. Anandan",
      email: "admin@aec.edu",
      role: "admin",
      employeeId: "ADMIN001",
      phone: "9876543240",
      avatar: "SA",
    },
  },
};

const AuthContext = createContext<AuthContextType | null>(null);

const AUTH_STORAGE_KEY = "@aec_auth_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
        if (stored) {
          setUser(JSON.parse(stored) as AppUser);
        }
      } catch (_) {
        // ignore
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const login = async (email: string, password: string) => {
    const normalized = email.trim().toLowerCase();
    const account = DEMO_ACCOUNTS[normalized];
    if (!account) return { success: false, error: "Account not found" };
    if (account.password !== password) return { success: false, error: "Incorrect password" };
    await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(account.user));
    setUser(account.user);
    return { success: true };
  };

  const logout = async () => {
    await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
