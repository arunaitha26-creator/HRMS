
import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [organization, setOrganization] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      
      if (parsedUser.orgId) {
        const orgs = JSON.parse(localStorage.getItem('organizations') || '[]');
        const org = orgs.find((o) => o.id === parsedUser.orgId);
        if (org) setOrganization(org);
      }
    }
  }, []);

  const login = async (email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find((u) => u.email === email && u.password === password);
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
      
      if (foundUser.orgId) {
        const orgs = JSON.parse(localStorage.getItem('organizations') || '[]');
        const org = orgs.find((o) => o.id === foundUser.orgId);
        if (org) setOrganization(org);
      }
      
      return true;
    }
    return false;
  };

  const register = async (email, password, name, orgName) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find((u) => u.email === email)) {
      return false;
    }

    let orgId;
    
    if (orgName) {
      const orgs = JSON.parse(localStorage.getItem('organizations') || '[]');
      const newOrg = {
        id: crypto.randomUUID(),
        name: orgName,
        createdBy: email,
      };
      orgs.push(newOrg);
      localStorage.setItem('organizations', JSON.stringify(orgs));
      orgId = newOrg.id;
      setOrganization(newOrg);
    }

    const newUser = {
      id: crypto.randomUUID(),
      email,
      password,
      name,
      orgId,
      role: orgName ? 'admin' : 'user',
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));

    return true;
  };

  const logout = () => {
    setUser(null);
    setOrganization(null);
    localStorage.removeItem('currentUser');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        organization,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
