import { useEffect } from "react";
import { useEvents } from "../context/useEvents";
import Header from "../components/layout/Header";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";

function EventsPage() {
  const { events, loading, error, search, category, setSearch, setCategory } = useEvents();

  // Sayfadan çıkınca arama sıfırlansın (yönetim tablosu tüm listeyi görsün)
  useEffect(() => {
    return () => {
      setSearch("");
      setCategory("");
    };
  }, [setSearch, setCategory]);

  const filtering = search.trim() !== "" || category !== "";

  // Sırayla: yükleniyor → hata → boş → kartlar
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
    content = (
      <p className="sonuc">
        {filtering ? "Aramanıza uygun etkinlik bulunamadı." : "Henüz etkinlik yok."}
      </p>
    );
  } else {
    content = (
      <>
        <p className="sonuc">{events.length} etkinlik listeleniyor.</p>
        <EventList events={events} />
      </>
    );
  }

  return (
    <>
      <Header title="Tüm Etkinlikler" text="Kampüste düzenlenen tüm etkinlikler." />
      <main>
        {/* Arama ve kategori API'ye parametre olarak gider; süzmeyi backend yapar */}
        <EventFilter
          searchText={search}
          category={category}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
        />
        {content}
      </main>
    </>
  );
}

export default EventsPage;
