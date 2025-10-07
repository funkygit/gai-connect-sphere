
export interface User {
  id: string;
  name: string;
  avatarUrl: string;
  email: string;
  status: 'active' | 'disabled';
}

export interface Participant {
  user: User;
  stream?: MediaStream;
  isMuted: boolean;
  isCameraOff: boolean;
  isLocal?: boolean;
}

export enum Page {
  LOGIN,
  DASHBOARD,
  USER_MANAGEMENT,
  MEETING_LOBBY,
  MEETING_ROOM,
}
