import { Link, useParams } from "react-router";
import { useEventById } from "../hooks/useEventById";
import { useAuth } from "../context/useAuth";
import Header from "../components/layout/Header";
import EventDetail from "../components/events/EventDetail";

function EventDetailPage() {
  const { id = "" } = useParams();
  const { user } = useAuth();
  // Sayfa kendi verisini kendisi ister: GET /events/:id
  const { event, loading, error } = useEventById(id);

  if (loading) {
    return (
      <>
        <Header title="Etkinlik Detayı" />
        <main>
          <p className="sonuc">Yükleniyor…</p>
        </main>
      </>
    );
  }

  if (error || !event) {
    return (
      <>
        <Header title="Etkinlik Bulunamadı" />
        <main>
          <p className="mesaj-kutusu hata" role="alert">
            {error || "Kayıt bulunamadı."}
          </p>
          <p>
            <Link to="/etkinlikler" className="buton">
              ← Listeye dön
            </Link>
          </p>
        </main>
      </>
    );
  }

  return (
    <>
      <Header title={event.title} text={`${event.category} · ${event.location}`} />
      <main>
        <EventDetail event={event} canEdit={user?._id === event.owner} />
      </main>
    </>
  );
}

export default EventDetailPage;
