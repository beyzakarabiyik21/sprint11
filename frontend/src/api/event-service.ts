import type { CampusEvent, Category } from "../types/campus-event";
import { client } from "./client";

// API'nin beklediği gövde: tarih "GG-AA-YYYY", kontenjan sayı, owner YOK (backend token'dan belirler)
export type EventBody = Omit<CampusEvent, "_id" | "owner" | "image">;

export interface EventQuery {
  search?: string;
  category?: Category | "";
}

// GET /events?search=…&category=… (süzmeyi backend yapar)
export async function getEvents(query: EventQuery = {}): Promise<CampusEvent[]> {
  const params: Record<string, string> = {};
  if (query.search) params.search = query.search;
  if (query.category) params.category = query.category;
  const { data } = await client.get<CampusEvent[]>("/events", { params });
  return data;
}

// GET /events/upcoming
export async function getUpcomingEvents(): Promise<CampusEvent[]> {
  const { data } = await client.get<CampusEvent[]>("/events/upcoming");
  return data;
}

// GET /events/:id
export async function getEventById(id: string): Promise<CampusEvent> {
  const { data } = await client.get<CampusEvent>(`/events/${id}`);
  return data;
}

// POST /events (token gerekir)
export async function createEvent(body: EventBody): Promise<CampusEvent> {
  const { data } = await client.post<CampusEvent>("/events", body);
  return data;
}

// PATCH /events/:id (token + sahiplik gerekir)
export async function updateEvent(id: string, body: EventBody): Promise<CampusEvent> {
  const { data } = await client.patch<CampusEvent>(`/events/${id}`, body);
  return data;
}

// DELETE /events/:id → 204, gövde yok
export async function deleteEvent(id: string): Promise<void> {
  await client.delete(`/events/${id}`);
}
