import { useEffect, useState, useCallback } from "react";

// Hook personnalisé pour gérer l'authentification de l'utilisateur
export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:3000/api/user/me", {
        credentials: "include"
      });

      if (res.status === 401) {
        setUser(null); 
        return;
      }

      const data = await res.json();
      setUser(data);
    } catch (err) {
      setUser(null);
    }
  }, []);

  useEffect(() => {
  
    refresh().finally(() => setLoading(false));

  
    if (user){
    const interval = setInterval(() => {
      refresh();
    }, 1000);
    return () => clearInterval(interval);
  }
  }, [refresh, user]);

  return { user, loading, refresh };
}
