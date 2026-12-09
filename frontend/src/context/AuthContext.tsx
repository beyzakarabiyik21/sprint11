import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import axios from "axios";
import type { User } from "../types/user";
import * as authService from "../api/auth-service";
import { TOKEN_KEY } from "../api/client";
import { AuthContext } from "./auth-context";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // Token varsa /auth/me yanıtı gelene kadar karar verilmez
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(TOKEN_KEY)));

  // Sayfa yenilenince: token localStorage'da durur → kullanıcıyı /auth/me'den geri yükle
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return; // token yoksa yapacak bir şey yok

    let ignore = false;
    authService
      .getCurrentUser()
      .then((me) => {
        if (!ignore) setUser(me);
      })
      .catch((err) => {
        // 401 → token'ın süresi dolmuş ya da geçersiz: sil
        if (axios.isAxiosError(err) && err.response?.status === 401) {
          localStorage.removeItem(TOKEN_KEY);
        }
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  async function login(email: string, password: string) {
    const { token, user } = await authService.login(email, password);
    localStorage.setItem(TOKEN_KEY, token);
    setUser(user);
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>
  );
}
