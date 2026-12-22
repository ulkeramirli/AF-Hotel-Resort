import type {
  Room,
  RoomType,
  RoomSettings,
  Review,
  Booking,
  User,
  Activity,
  ActivityCategory,
  Faq,
  Ticket,
  About,
  Settings,
  DashboardStats,
  Wonderland,
  Restaurant,
  MenuCategory,
  RestaurantSettings,
  ActivitySettings,
} from "@/types/api";

// Handle absolute URLs for Server-Side Rendering
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
const BASE = typeof window === "undefined" ? `${API_URL}/api` : "/api";

async function safeJson(res: Response) {
  const text = await res.text();
  try {
    return text ? JSON.parse(text) : {};
  } catch (error) {
    console.error("API response is not JSON:", text.substring(0, 200));
    return { success: false, message: "Gözlənilməz server xətası baş verdi. Zəhmət olmasa biraz sonra yenidən cəhd edin." };
  }
}

function setToken(token: string) {
  if (typeof window === "undefined") return;

  localStorage.setItem("af_token", token);

  document.cookie = `af_token=${token}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;
}

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  // Try cookie first
  const match = document.cookie.match(new RegExp("(^| )af_token=([^;]+)"));
  if (match) return match[2];
  // Fallback to localStorage
  const token = localStorage.getItem("af_token");
  if (!token || token === "null" || token === "undefined") return null;
  if (token.startsWith('"') && token.endsWith('"')) {
    return token.slice(1, -1);
  }
  return token;
}

function authHeaders(): HeadersInit {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

// AUTH
export async function login(email: string, password: string) {
  const res = await fetch(`${BASE}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await safeJson(res);
  if (data.success && data.data.token) {
    setToken(data.data.token);
  }
  return data;
}

export async function verifyLogin2FA(email: string, otp: string) {
  const res = await fetch(`${BASE}/login/verify-2fa`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, otp }),
  });
  const data = await safeJson(res);
  if (data.success && data.data.token) {
    setToken(data.data.token);
  }
  return data;
}

export function logout() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("af_token");

  document.cookie = "af_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
}

export function getRedirectAfterLogin(user: User) {
  return user.role === "admin" ? "/admin" : "/account";
}
export async function register(
  name: string,
  email: string,
  password: string,
): Promise<any> {
  try {
    const res = await fetch(`${BASE}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    return await safeJson(res);
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function forgotPassword(email: string): Promise<any> {
  try {
    const res = await fetch(`${BASE}/auth/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    return await safeJson(res);
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function resetPassword(
  email: string,
  otp: string,
  newPassword: string,
): Promise<any> {
  try {
    const res = await fetch(`${BASE}/auth/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp, newPassword }),
    });
    return await safeJson(res);
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function updateProfile(name: string, email: string): Promise<any> {
  try {
    const res = await fetch(`${BASE}/auth/profile`, {
      method: "PATCH",
      headers: authHeaders(),
      body: JSON.stringify({ name, email }),
    });
    const data = await safeJson(res);

    return data;
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function loginWithGoogle(
  name?: string,
  email?: string,
): Promise<any> {  try {
    const res = await fetch(`${BASE}/auth/google`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name || "Google User",
        email: email || "google_demo_user@example.com",
        googleId: "123456789",
      }),
    });
    const data = await safeJson(res);
    if (data.success) {
      setToken(data.data.token);
    }
    return data;
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

function normalizeI18n(field: any, defaultText = ""): { az: string; en: string; ru: string } {
  if (!field) return { az: defaultText, en: defaultText, ru: defaultText };
  if (typeof field === "string") return { az: field, en: field, ru: field };
  return {
    az: field.az || field.en || field.ru || defaultText,
    en: field.en || field.az || field.ru || defaultText,
    ru: field.ru || field.az || field.en || defaultText,
  };
}

// PUBLIC ROOM TYPES (for frontend pages)
const publicRoomsCache = new Map<string, PublicRoom>();

export interface PublicRoom {
  id: string;
  category: string; // The ID of the category
  categoryName: { az: string; en: string; ru: string };
  title: { az: string; en: string; ru: string };
  desc: { az: string; en: string; ru: string };
  capacity: { az: string; en: string; ru: string };
  rawCapacity: number;
  size: string;
  price: number;
  priceUsd?: number;
  priceEur?: number;
  images: string[];
  includes: { az: string[]; en: string[]; ru: string[] };
  beds?: number;
  baths?: number;
  rulesCheckIn?: string;
  rulesCheckOut?: string;
}

function isValidImageUrl(url: string): boolean {
  try {
    const u = new URL(url);
    const host = u.hostname;
    if (!host.includes(".")) return false;
    if (/^[^.]+\.(jpg|jpeg|png|webp|gif|svg|bmp)$/i.test(host)) return false;
    return true;
  } catch {
    return false;
  }
}

function sanitizeImages(images: string[] | undefined): string[] {
  if (!images?.length) return [];
  const valid = images.filter(isValidImageUrl);
  return valid;
}

export async function getPublicRooms(): Promise<PublicRoom[]> {
  try {
    const res = await fetch(`${BASE}/rooms`);
    const data = await safeJson(res);
    if (!data.success) return [];
    const rooms: Room[] = data.rooms ?? [];
    const publicRooms = rooms.map(
      (r): PublicRoom => ({
        id: r._id,
        category:
          typeof r.type === "object" && r.type !== null
            ? (r.type as any)._id
            : String(r.type),
        categoryName: normalizeI18n(
          typeof r.type === "object" && r.type !== null ? (r.type as any).name : null,
          "Otaq"
        ),
        title: normalizeI18n(r.name),
        desc: normalizeI18n(r.description),
        capacity: {
          az: `${r.capacity} nəfər`,
          en: `${r.capacity} persons`,
          ru: `${r.capacity} человек`,
        },
        rawCapacity: r.capacity || 2,
        size: r.sqft ? `${r.sqft} sqft` : "350 sqft",
        price: r.price,
        priceUsd: r.priceUsd,
        priceEur: (r as any).priceEur,
        images: sanitizeImages(r.images),
        includes: {
          az:
            (r.amenities as any)?.map((a: any) =>
              typeof a === "object" ? a.az : a,
            ) || [],
          en:
            (r.amenities as any)?.map((a: any) =>
              typeof a === "object" ? a.en : a,
            ) || [],
          ru:
            (r.amenities as any)?.map((a: any) =>
              typeof a === "object" ? a.ru : a,
            ) || [],
        },
        beds: r.beds,
        baths: r.baths,
        rulesCheckIn: r.rulesCheckIn as any,
        rulesCheckOut: r.rulesCheckOut as any,
      }),
    );
    if (typeof window !== "undefined") {
      publicRooms.forEach(r => publicRoomsCache.set(r.id, r));
    }
    return publicRooms;
  } catch {
    return [];
  }
}let roomSettingsCache: RoomSettings | null = null;
export async function getRoomSettings(): Promise<RoomSettings> {
  if (typeof window !== "undefined" && roomSettingsCache) return roomSettingsCache;
  const res = await fetch(`${BASE}/room-settings`);
  const data = await safeJson(res);
  if (!data.success)
    throw new Error(data.message || "Tənzimləmələr yüklənmədi");
  if (typeof window !== "undefined") roomSettingsCache = data.settings;
  return data.settings;
}export async function updateRoomSettings(
  payload: Partial<RoomSettings>,
): Promise<RoomSettings> {
  const res = await fetch(`${BASE}/room-settings`, {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  let data: any = {};
  try {
    const text = await res.text();
    if (text) data = JSON.parse(text);
  } catch {
    throw new Error("Тензimləmələr yenilənmədi: server cavabı oxunmadı");
  }
  if (!res.ok || !data.success)
    throw new Error(data.message || "Tənziməmələr yenilənmədi");
  if (typeof window !== 'undefined') roomSettingsCache = null;
  return data.settings;
}

export async function getPublicRoomById(
  id: string,
): Promise<PublicRoom | null> {
  if (typeof window !== "undefined" && publicRoomsCache.has(id)) {
    return publicRoomsCache.get(id) || null;
  }
  try {
    const res = await fetch(`${BASE}/rooms/${id}`);
    const data = await safeJson(res);
    if (!data.success || !data.room) return null;
    const r: Room = data.room;
    return {
      id: r._id,
      category:
        typeof r.type === "object" && r.type !== null
          ? (r.type as any)._id
          : String(r.type),
      categoryName: normalizeI18n(
        typeof r.type === "object" && r.type !== null ? (r.type as any).name : null,
        "Otaq"
      ),
      title: normalizeI18n(r.name),
      desc: normalizeI18n(r.description),
      capacity: {
        az: `${r.capacity} nəfər`,
        en: `${r.capacity} persons`,
        ru: `${r.capacity} человек`,
      },
      rawCapacity: r.capacity || 2,
      size: r.sqft ? `${r.sqft} sqft` : "350 sqft",
      price: r.price,
      priceUsd: r.priceUsd,
      priceEur: (r as any).priceEur,
      images: sanitizeImages(r.images),
      includes: {
        az:
          (r.amenities as any)?.map((a: any) =>
            typeof a === "object" ? a.az : a,
          ) || [],
        en:
          (r.amenities as any)?.map((a: any) =>
            typeof a === "object" ? a.en : a,
          ) || [],
        ru:
          (r.amenities as any)?.map((a: any) =>
            typeof a === "object" ? a.ru : a,
          ) || [],
      },
      beds: r.beds,
      baths: r.baths,
      rulesCheckIn: r.rulesCheckIn as any,
      rulesCheckOut: r.rulesCheckOut as any,
    };
  } catch {
    return null;
  }
}

// ROOMSexport async function getRooms(): Promise<Room[]> {
  const res = await fetch(`${BASE}/rooms`, { headers: authHeaders() });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Otaqlar yüklənmədi");
  return data.rooms ?? [];
}export async function createRoom(payload: Partial<Room>) {
  const res = await fetch(`${BASE}/rooms`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Otaq yaradılmadı");
  return data;
}export async function updateRoom(id: string, payload: Partial<Room>) {
  const res = await fetch(`${BASE}/rooms/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Otaq yenilənmədi");
  return data;
}export async function deleteRoom(id: string) {
  const res = await fetch(`${BASE}/rooms/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Otaq silinmədi");
  return data;
}

// ROOM TYPESlet roomTypesCache: RoomType[] | null = null;
export async function getRoomTypes(): Promise<RoomType[]> {
  if (typeof window !== "undefined" && roomTypesCache) return roomTypesCache;
  try {
    const res = await fetch(`${BASE}/room-types`, { headers: authHeaders() });
    if (!res.ok) return [];
    const text = await res.text();
    if (!text) return [];
    const data = JSON.parse(text);
    if (!data.success) return [];
    if (typeof window !== "undefined") roomTypesCache = data.roomTypes ?? [];
    return data.roomTypes ?? [];
  } catch (error) {
    console.error("Failed to parse roomTypes JSON:", error);
    return [];
  }
}export async function createRoomType(name: any) {
  const res = await fetch(`${BASE}/room-types`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ name }),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Kateqoriya yaradılmadı");
  if (typeof window !== 'undefined') roomTypesCache = null;
  return data;
}export async function updateRoomType(id: string, name: any) {
  const res = await fetch(`${BASE}/room-types/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify({ name }),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Kateqoriya yenilənmədi");
  if (typeof window !== 'undefined') roomTypesCache = null;
  return data;
}

export async function reorderRoomTypes(order: { id: string; order: number }[]) {
  const res = await fetch(`${BASE}/room-types/reorder`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ order }),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Kateqoriyalar sıralanmadı");
  if (typeof window !== 'undefined') roomTypesCache = null;
  return data;
}export async function deleteRoomType(id: string) {
  const res = await fetch(`${BASE}/room-types/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Kateqoriya silinmədi");
  if (typeof window !== 'undefined') roomTypesCache = null;
  return data;
}

// ACTIVITIESlet activitiesCache: Activity[] | null = null;
export async function getActivities(): Promise<Activity[]> {
  if (typeof window !== "undefined" && activitiesCache) return activitiesCache;
  try {
    const res = await fetch(`${BASE}/activities`, { headers: authHeaders() });
    if (!res.ok) return [];
    const text = await res.text();
    if (!text) return [];
    const data = JSON.parse(text);
    if (!data.success) return [];
    if (typeof window !== "undefined") activitiesCache = data.activities ?? [];
    return data.activities ?? [];
  } catch (error) {
    console.error("Failed to parse activities JSON:", error);
    return [];
  }
}export async function createActivity(payload: Partial<Activity>) {
  const res = await fetch(`${BASE}/activities`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Fəaliyyət yaradılmadı");
  if (typeof window !== 'undefined') activitiesCache = null;
  return data;
}export async function updateActivity(id: string, payload: Partial<Activity>) {
  const res = await fetch(`${BASE}/activities/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Fəaliyyət yenilənmədi");
  if (typeof window !== 'undefined') activitiesCache = null;
  return data;
}export async function deleteActivity(id: string) {
  const res = await fetch(`${BASE}/activities/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Fəaliyyət silinmədi");
  if (typeof window !== 'undefined') activitiesCache = null;
  return data;
}

// ACTIVITY CATEGORIESlet activityCategoriesCache: ActivityCategory[] | null = null;
export async function getActivityCategories(): Promise<ActivityCategory[]> {
  if (typeof window !== "undefined" && activityCategoriesCache) return activityCategoriesCache;
  const res = await fetch(`${BASE}/activity-categories`, {
    headers: authHeaders(),
  });
  const data = await safeJson(res);
  if (!data.success)
    throw new Error(data.message || "Kateqoriyalar yüklənmədi");
  if (typeof window !== "undefined") activityCategoriesCache = data.categories ?? [];
  return data.categories ?? [];
}export async function createActivityCategory(
  payload: Partial<ActivityCategory>,
) {
  const res = await fetch(`${BASE}/activity-categories`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Kateqoriya yaradılmadı");
  if (typeof window !== 'undefined') activityCategoriesCache = null;
  return data;
}export async function updateActivityCategory(
  id: string,
  payload: Partial<ActivityCategory>,
) {
  const res = await fetch(`${BASE}/activity-categories/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Kateqoriya yenilənmədi");
  if (typeof window !== 'undefined') activityCategoriesCache = null;
  return data;
}export async function deleteActivityCategory(id: string) {
  const res = await fetch(`${BASE}/activity-categories/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Kateqoriya silinmədi");
  if (typeof window !== 'undefined') activityCategoriesCache = null;
  return data;
}let activitySettingsCache: ActivitySettings | null = null;
export async function getActivitySettings(): Promise<ActivitySettings> {
  if (typeof window !== "undefined" && activitySettingsCache) return activitySettingsCache;
  const res = await fetch(`${BASE}/activity-settings`);
  const data = await safeJson(res);
  if (!data.success)
    throw new Error(data.message || "Tənzimləmələr yüklənmədi");
  if (typeof window !== "undefined") activitySettingsCache = data.settings;
  return data.settings;
}export async function updateActivitySettings(
  payload: Partial<ActivitySettings>,
): Promise<ActivitySettings> {
  const res = await fetch(`${BASE}/activity-settings`, {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success)
    throw new Error(data.message || "Tənzimləmələr yenilənmədi");
  if (typeof window !== 'undefined') activitySettingsCache = null;
  return data.settings;
}export async function getBookings(): Promise<Booking[]> {
  const res = await fetch(`${BASE}/bookings?limit=100`, {
    headers: authHeaders(),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Bronlar yüklənmədi");
  return data.bookings ?? [];
}

export async function getBookedDates(
  roomId: string,
): Promise<{ checkIn: string; checkOut: string }[]> {
  const res = await fetch(`${BASE}/bookings/dates?roomId=${roomId}`);
  const data = await safeJson(res);
  return data.dates ?? [];
}

export async function createPayment(payload: any): Promise<any> {
  try {
    const res = await fetch(`${BASE}/payment/create`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });

    return await safeJson(res);
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
}export async function updateBooking(id: string, payload: unknown) {
  const res = await fetch(`${BASE}/bookings/${id}`, {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Bron yenilənmədi");
  return data;
}export async function deleteBooking(id: string) {
  const res = await fetch(`${BASE}/bookings/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Bron silinmədi");
  return data;
}

// REVIEWSexport async function getReviews(): Promise<Review[]> {
  const res = await fetch(`${BASE}/reviews`, { headers: authHeaders() });
  const data = await safeJson(res);  return data.review ?? data.reviews ?? [];
}export async function getAllReviews(): Promise<Review[]> {
  const res = await fetch(`${BASE}/admin/reviews`, { headers: authHeaders() });
  const data = await safeJson(res);
  return data.reviews ?? data.review ?? [];
}

export async function createReview(payload: {
  fullName: string;
  emailOrPhone: string;
  message: string;
}) {
  const res = await fetch(`${BASE}/reviews`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}export async function updateReviewStatus(
  id: string,
  status: string,
  adminReply?: string,
) {
  const payload: { status: string; adminReply?: string } = { status };
  if (adminReply !== undefined) payload.adminReply = adminReply;

  const res = await fetch(`${BASE}/reviews/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Rəy yenilənmədi");
  return data;
}export async function deleteReview(id: string) {
  const res = await fetch(`${BASE}/reviews/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Rəy silinmədi");
  return data;
}

// FAQSlet faqsCache: Faq[] | null = null;
export async function getFaqs(): Promise<Faq[]> {
  if (typeof window !== "undefined" && faqsCache) return faqsCache;
  const res = await fetch(`${BASE}/faqs`, { headers: authHeaders() });
  const data = await safeJson(res);
  const faqs = data.faq ?? data.faqs ?? [];
  if (typeof window !== "undefined") faqsCache = faqs;
  return faqs;
}export async function createFaq(payload: Partial<Faq>) {
  const res = await fetch(`${BASE}/faqs`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Sual yaradılmadı");
  if (typeof window !== 'undefined') faqsCache = null;
  return data;
}export async function updateFaq(id: string, payload: Partial<Faq>) {
  const res = await fetch(`${BASE}/faqs/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Sual yenilənmədi");
  if (typeof window !== 'undefined') faqsCache = null;
  return data;
}export async function deleteFaq(id: string) {
  const res = await fetch(`${BASE}/faqs/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Sual silinmədi");
  if (typeof window !== 'undefined') faqsCache = null;
  return data;
}

// TICKETSlet ticketsCache: Ticket[] | null = null;
export async function getTickets(): Promise<Ticket[]> {
  if (typeof window !== "undefined" && ticketsCache) return ticketsCache;
  const res = await fetch(`${BASE}/tickets`, { headers: authHeaders() });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Biletlər yüklənmədi");
  if (typeof window !== "undefined") ticketsCache = data.tickets ?? [];
  return data.tickets ?? [];
}export async function createTicket(payload: Partial<Ticket>) {
  const res = await fetch(`${BASE}/tickets`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Bilet yaradılmadı");
  if (typeof window !== 'undefined') ticketsCache = null;
  return data;
}export async function updateTicket(id: string, payload: Partial<Ticket>) {
  const res = await fetch(`${BASE}/tickets/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Bilet yenilənmədi");
  if (typeof window !== 'undefined') ticketsCache = null;
  return data;
}export async function deleteTicket(id: string) {
  const res = await fetch(`${BASE}/tickets/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Bilet silinmədi");
  if (typeof window !== 'undefined') ticketsCache = null;
  return data;
}

// nastroyki
let settingsCache: Settings | null = null;
export async function getSettings(force = false): Promise<Settings | null> {
  if (!force && typeof window !== "undefined" && settingsCache) return settingsCache;
  try {
    const res = await fetch(`${BASE}/settings`, {
      headers: authHeaders(),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = await safeJson(res);
    if (typeof window !== "undefined") settingsCache = data.settings ?? null;
    return data.settings ?? null;
  } catch (error) {
    console.error("Failed to parse settings JSON:", error);
    return null;
  }
}
export async function updateSettings(payload: Partial<Settings>) {
  const res = await fetch(`${BASE}/settings`, {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success)
    throw new Error(data.message || "Tənzimləmələr yadda saxlanılmadı");
  if (typeof window !== 'undefined') {
    settingsCache = data.settings ?? null;
    window.dispatchEvent(new Event("settingsUpdated"));
  }
  return data;
}

// ABOUTlet aboutCache: About | null = null;
export async function getAbout(): Promise<About | null> {
  if (typeof window !== "undefined" && aboutCache) return aboutCache;
  try {
    const res = await fetch(`${BASE}/about`, { headers: authHeaders() });
    if (!res.ok) return null;
    const data = await safeJson(res);
    if (typeof window !== "undefined") aboutCache = data.about ?? null;
    return data.about ?? null;
  } catch {
    return null;
  }
}export async function updateAbout(payload: Partial<About>) {
  const res = await fetch(`${BASE}/about`, {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success)
    throw new Error(data.message || "Haqqımızda yadda saxlanılmadı");
  if (typeof window !== 'undefined') aboutCache = null;
  return data;
}

// DASHBOARDexport async function getDashboardStats(): Promise<DashboardStats | null> {
  try {
    const res = await fetch(`${BASE}/dashboard`, { headers: authHeaders() });
    if (!res.ok) return null;
    const data = await safeJson(res);
    if (!data.success) return null;
    return {
      ...data.stats,
      recentBookings: data.recentBookings ?? [],
      topRooms: (data.topRooms ?? []).map(
        (r: {
          _id?: { name?: string; type?: string; price?: number };
          bookings?: number;
        }) => ({
          name: r._id?.name ?? "Bilinmir",
          type: r._id?.type ?? "",
          price: r._id?.price ?? 0,
          count: r.bookings ?? 0,
        }),
      ),
    };
  } catch {
    return null;
  }
}

// WONDERLANDexport async function getWonderland(): Promise<Wonderland | null> {
  try {
    const res = await fetch(`${BASE}/wonderland`, { headers: authHeaders() });
    if (!res.ok) return null;
    const data = await safeJson(res);
    if (!data.success) return null;
    return data.wonderland ?? null;
  } catch {
    return null;
  }
}export async function updateWonderland(payload: Partial<Wonderland>) {
  const res = await fetch(`${BASE}/wonderland`, {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success)
    throw new Error(data.message || "Wonderland yadda saxlanılmadı");
  return data;
}

// RESTAURANTSexport async function getRestaurants(search?: string): Promise<Restaurant[]> {
  const query = search ? `?search=${encodeURIComponent(search)}` : "";
  const res = await fetch(`${BASE}/restaurants${query}`, {
    headers: authHeaders(),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Restoranlar yüklənmədi");
  return data.restaurants ?? [];
}export async function getRestaurantById(
  id: string,
): Promise<Restaurant | null> {
  const res = await fetch(`${BASE}/restaurants/${id}`, {
    headers: authHeaders(),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Restoran tapılmadı");
  return data.restaurant ?? null;
}export async function createRestaurant(payload: Partial<Restaurant>) {
  const res = await fetch(`${BASE}/restaurants`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Restoran yaradılmadı");
  return data;
}export async function updateRestaurant(
  id: string,
  payload: Partial<Restaurant>,
) {
  const res = await fetch(`${BASE}/restaurants/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Restoran yenilənmədi");
  return data;
}export async function deleteRestaurant(id: string) {
  const res = await fetch(`${BASE}/restaurants/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  const data = await safeJson(res);
  if (!data.success) throw new Error(data.message || "Restoran silinmədi");
  return data;
}export async function searchRestaurantMenu(
  id: string,
  query: string,
): Promise<MenuCategory[]> {
  const res = await fetch(
    `${BASE}/restaurants/${id}/menu-search?q=${encodeURIComponent(query)}`,
  );
  const data = await safeJson(res);
  if (!data.success)
    throw new Error(data.message || "Menyü axtarışı uğursuz oldu");
  return data.menu ?? [];
}export async function getRestaurantSettings(): Promise<RestaurantSettings> {
  const res = await fetch(`${BASE}/restaurant-settings`);
  const data = await safeJson(res);
  if (!data.success)
    throw new Error(data.message || "Tənzimləmələr yüklənmədi");
  return data.settings;
}export async function updateRestaurantSettings(
  payload: Partial<RestaurantSettings>,
): Promise<RestaurantSettings> {
  const res = await fetch(`${BASE}/restaurant-settings`, {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await safeJson(res);
  if (!data.success)
    throw new Error(data.message || "Tənzimləmələr yenilənmədi");
  return data.settings;
}

// UPLOAD
export async function uploadImage(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const token = getToken();
  const res = await fetch(`${BASE}/upload`, {
    method: "POST",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: formData,
  });
  return res.json();
}
export async function getCurrentUser() {
  const token = getToken();
  const headers = authHeaders();
  const res = await fetch(`${BASE}/auth/me`, {
    headers,
  });
  const data = await safeJson(res);
  return data.success ? data.data : null;
}
