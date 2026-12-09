import { createContext } from "react";
import type { CampusEvent, Category, EventInput } from "../types/campus-event";

export interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  search: string;
  category: Category | "";
  setSearch: (text: string) => void;
  setCategory: (category: Category | "") => void;
  addEvent: (data: EventInput) => Promise<CampusEvent>;
  updateEvent: (id: string, data: EventInput) => Promise<CampusEvent>;
  deleteEvent: (id: string) => Promise<void>;
}

export const EventsContext = createContext<EventsContextValue | null>(null);
