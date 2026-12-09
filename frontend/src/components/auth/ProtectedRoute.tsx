import type { ReactNode } from "react";
import { Navigate } from "react-router";
import { useAuth } from "../../context/useAuth";
import Header from "../layout/Header";

// Giriş isteyen sayfaları sarar
function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  // Token kontrolü bitmeden karar verme (yoksa yenileyince girişe atar)
  if (loading) {
    return (
      <>
        <Header title="Kampüs Etkinlikleri" />
        <main>
          <p className="sonuc">Yükleniyor…</p>
        </main>
      </>
    );
  }

  if (!user) return <Navigate to="/giris" replace />;

  return children;
}

export default ProtectedRoute;
