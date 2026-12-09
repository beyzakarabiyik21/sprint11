import { useState } from "react";
import { Link } from "react-router";
import { useEvents } from "../context/useEvents";
import { useAuth } from "../context/useAuth";
import { getErrorMessage } from "../api/client";
import { formatDate } from "../utils/format-date";
import Header from "../components/layout/Header";

function AdminPage() {
  const { events, loading, error, deleteEvent } = useEvents();
  const { user } = useAuth();
  const [actionError, setActionError] = useState("");
  const [deletingId, setDeletingId] = useState("");

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`"${title}" silinsin mi?`)) return;
    setActionError("");
    setDeletingId(id);
    try {
      // Önce API, sonra state (context içinde)
      await deleteEvent(id);
    } catch (err) {
      // 403 → "Bu etkinlik size ait değil."
      setActionError(getErrorMessage(err));
    } finally {
      setDeletingId("");
    }
  }

  let content;
  if (loading) {
    content = <p className="sonuc">Yükleniyor…</p>;
  } else if (error) {
    content = (
      <p className="mesaj-kutusu hata" role="alert">
        {error}
      </p>
    );
  } else if (events.length === 0) {
    content = <p className="sonuc">Henüz etkinlik yok.</p>;
  } else {
    content = (
      <div className="tablo-kapsayici">
        <table className="yonetim-tablosu">
          <thead>
            <tr>
              <th>Etkinlik</th>
              <th>Tarih</th>
              <th>Kategori</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => {
              // Düğmeler yalnızca sahibine
              const isOwner = user?._id === event.owner;
              return (
                <tr key={event._id}>
                  <td data-label="Etkinlik">{event.title}</td>
                  <td data-label="Tarih">{formatDate(event.date)}</td>
                  <td data-label="Kategori">{event.category}</td>
                  <td className="islem-butonlari">
                    {isOwner ? (
                      <>
                        <Link to={`/yonetim/duzenle/${event._id}`} className="buton">
                          Düzenle
                        </Link>
                        <button
                          type="button"
                          className="buton tehlike"
                          disabled={deletingId === event._id}
                          onClick={() => handleDelete(event._id, event.title)}
                        >
                          {deletingId === event._id ? "Siliniyor…" : "Sil"}
                        </button>
                      </>
                    ) : (
                      <span className="soluk">Başkasına ait</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <>
      <Header title="Etkinlik Yönetimi" />
      <main>
        <p>
          <Link to="/yonetim/ekle" className="buton">
            + Yeni etkinlik
          </Link>
        </p>

        {actionError && (
          <p className="mesaj-kutusu hata" role="alert">
            {actionError}
          </p>
        )}

        {content}
      </main>
    </>
  );
}

export default AdminPage;
