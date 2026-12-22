export interface User {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  createdAt?: string;
  updatedAt?: string;
}

export interface About {
  _id?: string;
  title: any;
  description: any;
  images: string[];
}

export interface RoomType {
  _id: string;
  name: {
    az: string;
    en: string;
    ru: string;
  };
  order?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface RoomSettings {
  tag: string;
  title: string;
  subtitle: string;
}

export interface PublicRoom {
  id: string;
  name: Record<string, string>;
  type: string;
  price: number;
  priceUsd?: number;
  images: string[];
  capacity: { adults: number; children: number };
  includes: Record<string, string[]>;
}

export interface Room {
  _id: string;
  name: any;
  type: string | any;
  description: any;
  price: number;
  priceUsd?: number;
  priceEur?: number;
  capacity: number;
  amenities: any[];
  images: string[];
  beds?: number;
  baths?: number;
  sqft?: number;
  rulesCheckIn?: any;
  rulesCheckOut?: any;
  isAvailable: boolean;
  createdBy?: { _id: string; name: string; email: string };
  createdAt?: string;
  updatedAt?: string;
}

// Booking model fields match exactly what the Mongoose schema has:
// guestName, email, phone (NOT fullName/emailOrPhone)
export interface Booking {
  _id: string;
  room?: Room;
  guestName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  status: "pending" | "confirmed" | "cancelled";
  paymentStatus?: "pending" | "paid" | "failed" | "refunded";
  paymentTransaction?: string;
  amount?: number;
  currency?: "AZN" | "USD" | "EUR";
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Review model: fullName, emailOrPhone, message, adminReply, status
export interface Review {
  _id: string;
  fullName: string;
  emailOrPhone: string;
  message: string;
  status: "pending" | "approved" | "rejected";
  adminReply?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Faq {
  _id: string;
  question: any;
  answer: any;
  createdAt?: string;
  updatedAt?: string;
}

export interface Ticket {
  _id: string;
  name: any;
  price: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ActivityStat {
  value: string;
  label: string;
  sub: string;
}

export interface ActivitySettings {
  tag: string;
  title: string;
  subtitle: string;
  stats: ActivityStat[];
}

export interface ActivityCategory {
  _id: string;
  name: any;
  description?: any;
  emoji?: string;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Activity {
  _id: string;
  title: any;
  description: any;
  image: string;
  images?: string[];
  category: string;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Settings {
  _id?: string;
  hotelName: any;
  phone: string;
  email: string;
  address: any;
  instagram: string;
  facebook: string;
  tiktok: string;
  googleMapsLink: string;
  reception: string;
  aquapark: string;
  dining: string;
  bookingEnabled?: boolean;
  bookingClosedMessage?: any;
}

export interface MenuItem {
  _id?: string;
  name: any;
  description: any;
  price: number;
  image: string;
}

export interface MenuCategory {
  _id?: string;
  name: any;
  items: MenuItem[];
}

export interface RestaurantWorkingHours {
  breakfast: string;
  lunch: string;
  dinner: string;
}

export interface Restaurant {
  _id: string;
  name: any;
  image: string;
  description: any;
  workingHours: RestaurantWorkingHours;
  phone: string;
  menu: MenuCategory[];
  createdAt?: string;
  updatedAt?: string;
}

export interface RestaurantSettings {
  tag: string;
  title: string;
  subtitle: string;
}

export interface WonderlandGame {
  _id?: string;
  name: any;
  image: string;
  description: any;
}

export interface WonderlandBigAttraction {
  _id?: string;
  title: any;
  games: WonderlandGame[];
}

export interface WonderlandSmallAttraction {
  _id?: string;
  name: any;
  description: any;
  icon?: string;
}

export interface WonderlandTicket {
  _id?: string;
  name: any;
  price: string;
}

export interface Wonderland {
  _id?: string;
  title: any;
  tag: any;
  workingHours: string;
  description: any;
  discount: {
    enabled: boolean;
    percentage: number;
  };
  tickets: WonderlandTicket[];
  smallAttractions: WonderlandSmallAttraction[];
  bigAttractions: WonderlandBigAttraction[];
  createdAt?: string;
  updatedAt?: string;
}

export interface DashboardStats {
  totalRooms: number;
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  cancelledBookings: number;
  occupancyRate: number;
  totalRevenue: number;
  totalReviews: number;
  monthlyBookings: number;
  recentBookings?: Booking[];
  topRooms?: Array<{ name: string; type: string; price: number; count: number }>;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}