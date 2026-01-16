import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

// Types
export type UserRole = 'ADMIN' | 'GUEST';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
}

// Mock users database
const mockUsers: (User & { password: string })[] = [
  { id: '1', name: 'Resort Admin', email: 'admin@resort.com', password: 'admin123', role: 'ADMIN' },
  { id: '2', name: 'John Guest', email: 'guest@resort.com', password: 'guest123', role: 'GUEST' },
];

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('resort_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback(async (email: string, password: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const foundUser = mockUsers.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('resort_user', JSON.stringify(userWithoutPassword));
      localStorage.setItem('resort_token', `mock_jwt_${foundUser.id}_${Date.now()}`);
      return { success: true, message: 'Login successful!' };
    }
    
    return { success: false, message: 'Invalid email or password' };
  }, []);

  const register = useCallback(async (name: string, email: string, password: string, role: UserRole) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const exists = mockUsers.find(u => u.email === email);
    if (exists) {
      return { success: false, message: 'Email already registered' };
    }
    
    const newUser: User & { password: string } = {
      id: String(mockUsers.length + 1),
      name,
      email,
      password,
      role,
    };
    
    mockUsers.push(newUser);
    
    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    localStorage.setItem('resort_user', JSON.stringify(userWithoutPassword));
    localStorage.setItem('resort_token', `mock_jwt_${newUser.id}_${Date.now()}`);
    
    return { success: true, message: 'Registration successful!' };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('resort_user');
    localStorage.removeItem('resort_token');
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
