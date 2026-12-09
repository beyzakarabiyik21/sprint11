import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { CampusEvent, Category, EventInput } from "../types/campus-event";
import * as eventService from "../api/event-service";
import type { EventBody } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import { toApiDate } from "../utils/format-date";
import { EventsContext } from "./events-context";

// Form verisi → API gövdesi: kontenjan sayı, tarih "GG-AA-YYYY", owner yok
function toBody(data: EventInput): EventBody {
  return {
    title: data.title,
    category: data.category,
    date: toApiDate(data.date),
    time: data.time,
    location: data.location,
    capacity: Number(data.capacity),
    description: data.description,
  };
}

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [error, setError] = useState("");
  // Son yanıtın hangi arama/kategori için geldiği; farklıysa yükleniyor
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const key = `${search.trim()}|${category}`;
  const loading = loadedKey !== key;

  // İlk açılışta ve arama/kategori değişince listeyi API'den iste
  useEffect(() => {
    let ignore = false; // eski isteğin yanıtı yenisini ezmesin
    const requestKey = `${search.trim()}|${category}`;

    // Yazarken her harfte istek atmamak için kısa bekleme
    const timer = setTimeout(
      async () => {
        try {
          const list = await eventService.getEvents({ search: search.trim(), category });
          if (ignore) return;
          setEvents(list);
          setError("");
        } catch (err) {
          if (ignore) return;
          setError(getErrorMessage(err));
        }
        setLoadedKey(requestKey);
      },
      search ? 300 : 0
    );

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [search, category]);

  // Önce API, sonra state: listeye backend'in yanıtı eklenir (_id ve owner yalnızca orada)
  async function addEvent(data: EventInput) {
    const created = await eventService.createEvent(toBody(data));
    setEvents((prev) => [...prev, created]);
    return created;
  }

  async function updateEvent(id: string, data: EventInput) {
    const updated = await eventService.updateEvent(id, toBody(data));
    setEvents((prev) => prev.map((e) => (e._id === id ? updated : e)));
    return updated;
  }

  async function deleteEvent(id: string) {
    await eventService.deleteEvent(id);
    setEvents((prev) => prev.filter((e) => e._id !== id));
  }

  return (
    <EventsContext.Provider
      value={{
        events,
        loading,
        error,
        search,
        category,
        setSearch,
        setCategory,
        addEvent,
        updateEvent,
        deleteEvent,
      }}
    >
      {children}
    </EventsContext.Provider>
  );
}
