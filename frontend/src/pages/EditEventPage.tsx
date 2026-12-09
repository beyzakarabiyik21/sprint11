import { Link, useNavigate, useParams } from "react-router";
import { useEventById } from "../hooks/useEventById";
import { useEvents } from "../context/useEvents";
import { useAuth } from "../context/useAuth";
import { toInputDate } from "../utils/format-date";
import Header from "../components/layout/Header";
import EventForm from "../components/forms/EventForm";

function EditEventPage() {
  const { id = "" } = useParams();
  const { updateEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();
  // Sayfa kendi verisini kendisi ister: GET /events/:id
  const { event, loading, error } = useEventById(id);

  const backLink = (
    <p>
      <Link to="/yonetim" className="buton">
        ← Yönetime dön
      </Link>
    </p>
  );

  if (loading) {
    return (
      <>
        <Header title="Etkinlik Güncelle" />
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
          {backLink}
        </main>
      </>
    );
  }

  // Sahibi değilse form yerine mesaj
  if (user?._id !== event.owner) {
    return (
      <>
        <Header title={event.title} text={`${event.category} · ${event.location}`} />
        <main>
          <p className="mesaj-kutusu hata" role="alert">
            Bu etkinlik size ait değil.
          </p>
          {backLink}
        </main>
      </>
    );
  }

  return (
    <>
      <Header title={event.title} text={`${event.category} · ${event.location}`} />
      <main className="dar">
        <h2>Etkinlik Güncelle</h2>
        <EventForm
          key={event._id}
          initial={{
            title: event.title,
            category: event.category,
            date: toInputDate(event.date), // API → kutu
            time: event.time,
            location: event.location,
            capacity: event.capacity,
            description: event.description,
          }}
          submitLabel="Güncelle"
          onSubmit={async (data) => {
            await updateEvent(event._id, data);
            navigate(`/etkinlikler/${event._id}`);
          }}
        />
      </main>
    </>
  );
}

export default EditEventPage;
