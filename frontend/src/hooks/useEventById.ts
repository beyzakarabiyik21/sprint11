import { useEffect, useState } from "react";
import type { CampusEvent } from "../types/campus-event";
import { getEventById } from "../api/event-service";
import { getErrorMessage } from "../api/client";

interface Result {
  id: string; // yanıtın hangi id için geldiği
  event: CampusEvent | null;
  error: string;
}

// Tek etkinliği API'den ister: GET /events/:id
export function useEventById(id: string) {
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    let ignore = false;
    getEventById(id)
      .then((event) => {
        if (!ignore) setResult({ id, event, error: "" });
      })
      .catch((err) => {
        // 404 → "Kayıt bulunamadı."
        if (!ignore) setResult({ id, event: null, error: getErrorMessage(err) });
      });
    return () => {
      ignore = true;
    };
  }, [id]);

  // Bu id için yanıt henüz gelmediyse yükleniyor
  const loading = result?.id !== id;
  return {
    loading,
    event: loading ? null : result.event,
    error: loading ? "" : result.error,
  };
}
