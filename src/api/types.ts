// Shared API types matching the Spring Boot entities

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  image: string;
  lat: number;
  lng: number;
  created_at?: string;
}

export interface MembershipPlan {
  id: number;
  name: string;
  price: number;
  period: string;
  popular: boolean;
  features: string[];
  created_at?: string;
}

export interface Facility {
  id: number;
  name: string;
  icon: string;
  description: string;
  image: string;
  created_at?: string;
}

export interface Trainer {
  id: number;
  name: string;
  role: string;
  experience: string;
  certifications: string[];
  specialization: string;
  rating: number;
  reviews: number;
  image: string;
  created_at?: string;
}

export interface FitnessClass {
  id: number;
  name: string;
  day: string;
  time: string;
  duration: string;
  difficulty: string;
  trainer: string;
  image: string;
  description: string;
  created_at?: string;
}

export interface GalleryImage {
  id: number;
  src: string;
  title: string;
  category: string;
  created_at?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  rating: number;
  image: string;
  text: string;
  created_at?: string;
}

export interface Faq {
  id: number;
  question: string;
  answer: string;
  created_at?: string;
}

export interface Stat {
  id: number;
  label: string;
  value: number;
  suffix: string;
  created_at?: string;
}

export interface Registration {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  age: number | null;
  gender: string | null;
  branch: string | null;
  plan: string | null;
  goal: string | null;
  timing: string | null;
  medical: string | null;
  message: string | null;
  status: string;
  created_at: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  created_at: string;
}

export interface Payment {
  id: number;
  plan: string;
  amount: number;
  tax: number;
  total: number;
  card_name: string | null;
  transaction_id: string | null;
  status: string;
  created_at: string;
}
