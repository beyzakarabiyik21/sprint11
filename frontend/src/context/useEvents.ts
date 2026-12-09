import { useContext } from "react";
import { EventsContext } from "./events-context";

export function useEvents() {
  const ctx = useContext(EventsContext);
  if (!ctx) throw new Error("useEvents, EventsProvider içinde kullanılmalı");
  return ctx;
}
