import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../../context/useAuth";

const linkClass = ({ isActive }: { isActive: boolean }) => (isActive ? "aktif" : "");

function Navigation() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav>
      <NavLink to="/" end className={linkClass}>
        Ana Sayfa
      </NavLink>
      <NavLink to="/etkinlikler" className={linkClass}>
        Etkinlikler
      </NavLink>

      {/* Token kontrolü sürerken oturum bağlantıları gösterilmez */}
      {!loading &&
        (user ? (
          <>
            <NavLink to="/yonetim" className={linkClass}>
              Yönetim
            </NavLink>
            <span className="kullanici">
              <span className="kullanici-adi">{user.name}</span>
              <button type="button" className="cikis-butonu" onClick={handleLogout}>
                Çıkış
              </button>
            </span>
          </>
        ) : (
          <>
            <NavLink to="/giris" className={linkClass}>
              Giriş
            </NavLink>
            <NavLink to="/kayit" className={linkClass}>
              Kayıt
            </NavLink>
          </>
        ))}
    </nav>
  );
}

export default Navigation;
