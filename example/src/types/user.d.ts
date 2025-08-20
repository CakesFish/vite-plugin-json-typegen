// Auto-generated type definitions
// Generated at: 2025-08-20T02:22:41.536Z

export interface UserProfileLocationCoordinates {
  lat: number;
  lng: number;
}

export interface UserProfileLocation {
  city: string;
  country: string;
  coordinates: UserProfileLocationCoordinates;
}

export interface UserProfile {
  age: number;
  avatar: string;
  bio: string;
  location: UserProfileLocation;
}

export interface UserProjectsItem {
  id: number;
  name: string;
  status: string;
  technologies: (string)[];
}

export interface UserSettingsNotifications {
  email: boolean;
  push: boolean;
  sms: boolean;
}

export interface UserSettingsPrivacy {
  profileVisible: boolean;
  showEmail: boolean;
}

export interface UserSettings {
  theme: string;
  notifications: UserSettingsNotifications;
  privacy: UserSettingsPrivacy;
}

export interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
  profile: UserProfile;
  tags: (string)[];
  projects: UserProjectsItem[];
  settings: UserSettings;
}

export default User;
