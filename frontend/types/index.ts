export interface LocalizedContent {
  en: string;
}

export interface MediaContent {
  images: string[];
  videos: string[];
}

export interface Scam {
  id: string;
  type: string;
  title: LocalizedContent;
  description: LocalizedContent;
  warning_signs: LocalizedContent[];
  safety_tips: LocalizedContent[];
  examples: LocalizedContent[];
  media: MediaContent;
  severity: 'low' | 'medium' | 'high';
  trending: boolean;
  report_count: number;
  created_at: string;
  updated_at: string;
}

export interface RedFlag {
  flag: string;
  description: string;
}

export interface MessageAnalysis {
  risk_level: 'low' | 'suspicious' | 'high';
  explanation: string;
  red_flags: RedFlag[];
  recommendations: string[];
  consequences: string[];
}

export interface Helpline {
  name: string;
  number: string;
  description: string;
  state?: string;
}

export interface User {
  id?: string;
  device_id: string;
  feed_language: string;
  navigation_language: string;
  notification_enabled: boolean;
  notification_frequency: string;
  message_protection_enabled: boolean;
  saved_scams: string[];
  onboarding_completed: boolean;
  created_at?: string;
}
