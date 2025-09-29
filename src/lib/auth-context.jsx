import { useState, useEffect } from "react";
import { getUserById } from "@/lib/data";
import { AuthContext } from "./auth-context-constants";

/**
 * @typedef {Object} AuthContextType
 * @property {Object|null} user
 * @property {boolean} isLoading
 * @property {string|null} error
 * @property {function} login
 * @property {function} logout
 * @property {boolean} isAuthenticated
 */

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check for existing session on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // In a real app, this would verify a token with a backend
        // Here, we'll simulate by checking localStorage
        const storedUserId = localStorage.getItem("currentUserId");

        if (storedUserId) {
          const userData = await getUserById(storedUserId);
          if (userData) {
            setUser(userData);
          } else {
            // User data not found, clear invalid session
            localStorage.removeItem("currentUserId");
          }
        }
      } catch (err) {
        setError("Authentication error");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Login function - in a real app this would validate with a backend
  const login = async (email, password) => {
    setIsLoading(true);
    setError(null);

    try {
      // For demo purposes only - in a real app you would make an API call
      // This is simulating a login by finding a matching user by email
      const allUsers = await fetch("/api/users")
        .then((res) => res.json())
        .catch(() => {
          // Fallback to mock data if API is not available
          return [
            {
              id: "u1",
              name: "John Doe",
              email: "admin@example.com", // Default login for demo
              role: "r4", // Admin role
              avatar: "https://ui-avatars.com/api/?name=John+Doe",
              department: "d1",
              position: "System Administrator",
              dateJoined: "2022-01-01",
              status: "active",
            },
          ];
        });

      const foundUser = allUsers.find((u) => u.email === email);

      if (foundUser && password === "password") {
        // Simple password check for demo
        setUser(foundUser);
        localStorage.setItem("currentUserId", foundUser.id);
      } else {
        throw new Error("Invalid credentials");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUserId");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        error,
        login,
        logout,
        isAuthenticated: !!user,
      }}>
      {children}
    </AuthContext.Provider>
  );
}

// useAuth hook has been moved to src/hooks/use-auth.js to avoid React Fast Refresh issues
