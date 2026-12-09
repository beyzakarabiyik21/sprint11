import axios from "axios";

// Token localStorage'da bu anahtarla durur
export const TOKEN_KEY = "token";

// Bütün istekler bu tek istemciden geçer; adres yalnızca .env'den gelir
export const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

// Her istekten hemen önce: token varsa Authorization başlığına ekle
client.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Yakalanan hatayı kullanıcıya gösterilecek tek cümleye çevirir.
// overrides: sayfaya özel mesajlar (ör. girişte 401 → "E-posta ya da şifre hatalı.")
export function getErrorMessage(
  error: unknown,
  overrides: Partial<Record<number, string>> = {}
): string {
  if (!axios.isAxiosError(error)) return "Beklenmeyen bir hata oluştu.";

  // response yoksa sunucuya hiç ulaşılamamıştır
  if (!error.response) return "Sunucuya ulaşılamadı. Backend çalışıyor mu?";

  const status = error.response.status;
  if (overrides[status]) return overrides[status];
  if (status === 401) return "Giriş yapmalısınız.";
  if (status === 403) return "Bu etkinlik size ait değil.";
  if (status === 404) return "Kayıt bulunamadı.";

  const data = error.response.data as { error?: { message?: string } } | undefined;
  return data?.error?.message ?? "Beklenmeyen bir hata oluştu.";
}
