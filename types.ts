
export type User = {
  id: string;
  name: string;
  email: string;
  isSubscribed: boolean;
};

export type UserMode = 'child' | 'adult';

export type ContentItem = {
  id: string;
  title: string;
  description: string;
  type: 'game' | 'book' | 'video' | 'study';
  image: string;
  category: string;
};

export enum AppState {
  LANDING = 'LANDING',
  MODE_SELECTION = 'MODE_SELECTION',
  AUTH = 'AUTH',
  PAYMENT = 'PAYMENT',
  DASHBOARD = 'DASHBOARD',
  GAME_VIEW = 'GAME_VIEW'
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
