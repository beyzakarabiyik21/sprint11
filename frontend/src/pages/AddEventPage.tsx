import { useNavigate } from "react-router";
import { useEvents } from "../context/useEvents";
import Header from "../components/layout/Header";
import EventForm from "../components/forms/EventForm";

function AddEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();

  return (
    <>
      <Header title="Etkinlik Ekle" />
      <main className="dar">
        <EventForm
          submitLabel="Kaydet"
          onSubmit={async (data) => {
            // Hata olursa EventForm yakalar ve mesajı gösterir; kullanıcı sayfada kalır
            await addEvent(data);
            navigate("/yonetim");
          }}
        />
      </main>
    </>
  );
}

export default AddEventPage;
