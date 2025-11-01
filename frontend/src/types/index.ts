export interface User {
  _id: string;
  username: string;
  email: string;
  currentStreak: number;
  longestStreak: number;
  lastWatchedDate: Date | null;
  totalVideosWatched: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Course {
  _id: string;
  title: string;
  description: string;
  thumbnail: string;
  youtubePlaylistId?: string;
  category: string;
  totalVideos: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Video {
  _id: string;
  courseId: string;
  title: string;
  description: string;
  youtubeVideoId: string;
  duration: number;
  order: number;
  thumbnail: string;
  progress?: VideoProgressInfo;
  createdAt: Date;
  updatedAt: Date;
}

export interface VideoProgressInfo {
  completed: boolean;
  notes: string;
  watchTime: number;
  lastWatchedAt: Date | null;
}

export interface VideoProgress {
  _id: string;
  userId: string;
  videoId: string;
  courseId: string;
  completed: boolean;
  completedAt: Date | null;
  notes: string;
  watchTime: number;
  lastWatchedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Resource {
  _id: string;
  videoId: string;
  userId: string;
  type: 'pdf' | 'link' | 'file';
  title: string;
  url: string;
  fileName?: string;
  fileSize?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CourseProgress {
  totalVideos: number;
  completedVideos: number;
  remainingVideos: number;
  progressPercentage: number;
}

export interface UserStats {
  currentStreak: number;
  longestStreak: number;
  totalVideosWatched: number;
  lastWatchedDate: Date | null;
}

