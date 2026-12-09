import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { CampusEvent } from "../types/campus-event";
import { getUpcomingEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import Header from "../components/layout/Header";
import EventList from "../components/events/EventList";

function HomePage() {
  const [upcoming, setUpcoming] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Yaklaşanlar backend'den: GET /events/upcoming
  useEffect(() => {
    let ignore = false;
    getUpcomingEvents()
      .then((list) => {
        if (!ignore) setUpcoming(list);
      })
      .catch((err) => {
        if (!ignore) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  let content;
  if (loading) {
    content = <p className="sonuc">Yükleniyor…</p>;
  } else if (error) {
    content = (
      <p className="mesaj-kutusu hata" role="alert">
        {error}
      </p>
    );
  } else {
    content = <EventList events={upcoming} emptyText="Henüz etkinlik yok." />;
  }

  return (
    <>
      <Header
        title="Kampüs Etkinlikleri"
        text="Fakültedeki seminer, atölye ve söyleşileri tek yerden takip edin."
      />
      <main>
        <h2>Yaklaşan Etkinlikler</h2>
        {content}
        <p className="alt-buton">
          <Link to="/etkinlikler" className="buton">
            Tüm etkinlikleri gör
          </Link>
        </p>
      </main>
    </>
  );
}

export default HomePage;
