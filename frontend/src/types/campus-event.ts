export const categories = ["Seminer", "Atölye", "Söyleşi", "Yarışma"] as const;

export type Category = (typeof categories)[number];

// API'den gelen etkinlik (tarih "GG-AA-YYYY")
export interface CampusEvent {
  _id: string;
  title: string;
  category: Category;
  capacity: number;
  date: string;
  time: string;
  location: string;
  description: string;
  owner: string; // oluşturan kullanıcının _id'si
  image?: string;
}

// Formdan gelen veri (tarih kutunun biçiminde: "YYYY-AA-GG")
export type EventInput = Omit<CampusEvent, "_id" | "owner" | "image">;
