import axios from 'axios';
import type { User, Course, Video, VideoProgress, Resource, CourseProgress, UserStats } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// User APIs
export const userAPI = {
  getOrCreate: async (username: string, email: string): Promise<User> => {
    const { data } = await api.post('/users', { username, email });
    return data;
  },
  
  getById: async (id: string): Promise<User> => {
    const { data } = await api.get(`/users/${id}`);
    return data;
  },
  
  getStats: async (id: string): Promise<UserStats> => {
    const { data } = await api.get(`/users/${id}/stats`);
    return data;
  },
};

// Course APIs
export const courseAPI = {
  getAll: async (): Promise<Course[]> => {
    const { data } = await api.get('/courses');
    return data;
  },
  
  getById: async (id: string): Promise<Course> => {
    const { data } = await api.get(`/courses/${id}`);
    return data;
  },
  
  create: async (course: Partial<Course>): Promise<Course> => {
    const { data } = await api.post('/courses', course);
    return data;
  },
  
  update: async (id: string, course: Partial<Course>): Promise<Course> => {
    const { data } = await api.put(`/courses/${id}`, course);
    return data;
  },
  
  delete: async (id: string): Promise<void> => {
    await api.delete(`/courses/${id}`);
  },
  
  getProgress: async (courseId: string, userId: string): Promise<CourseProgress> => {
    const { data } = await api.get(`/courses/${courseId}/progress/${userId}`);
    return data;
  },
};

// Video APIs
export const videoAPI = {
  getByCourse: async (courseId: string): Promise<Video[]> => {
    const { data } = await api.get(`/videos/course/${courseId}`);
    return data;
  },
  
  getWithProgress: async (courseId: string, userId: string): Promise<Video[]> => {
    const { data } = await api.get(`/videos/course/${courseId}/user/${userId}`);
    return data;
  },
  
  getById: async (id: string): Promise<Video> => {
    const { data } = await api.get(`/videos/${id}`);
    return data;
  },
  
  create: async (video: Partial<Video>): Promise<Video> => {
    const { data } = await api.post('/videos', video);
    return data;
  },
  
  update: async (id: string, video: Partial<Video>): Promise<Video> => {
    const { data } = await api.put(`/videos/${id}`, video);
    return data;
  },
  
  delete: async (id: string): Promise<void> => {
    await api.delete(`/videos/${id}`);
  },
};

// Progress APIs
export const progressAPI = {
  update: async (progress: {
    userId: string;
    videoId: string;
    courseId: string;
    completed?: boolean;
    notes?: string;
    watchTime?: number;
  }): Promise<VideoProgress> => {
    const { data } = await api.post('/progress', progress);
    return data;
  },
  
  getByVideo: async (videoId: string, userId: string): Promise<VideoProgress> => {
    const { data } = await api.get(`/progress/video/${videoId}/user/${userId}`);
    return data;
  },
  
  getAllByUser: async (userId: string): Promise<VideoProgress[]> => {
    const { data } = await api.get(`/progress/user/${userId}`);
    return data;
  },
  
  updateNotes: async (userId: string, videoId: string, courseId: string, notes: string): Promise<VideoProgress> => {
    const { data } = await api.post('/progress/notes', { userId, videoId, courseId, notes });
    return data;
  },
};

// Resource APIs
export const resourceAPI = {
  getByVideo: async (videoId: string): Promise<Resource[]> => {
    const { data } = await api.get(`/resources/video/${videoId}`);
    return data;
  },
  
  create: async (resource: Partial<Resource>): Promise<Resource> => {
    const { data } = await api.post('/resources', resource);
    return data;
  },
  
  update: async (id: string, resource: Partial<Resource>): Promise<Resource> => {
    const { data } = await api.put(`/resources/${id}`, resource);
    return data;
  },
  
  delete: async (id: string): Promise<void> => {
    await api.delete(`/resources/${id}`);
  },
};

// YouTube APIs
export const youtubeAPI = {
  importPlaylist: async (courseId: string, playlistId: string): Promise<{
    message: string;
    imported: number;
    skipped: number;
    total: number;
    error?: string;
    requiresApiKey?: boolean;
  }> => {
    const { data } = await api.post(`/youtube/import/${courseId}/${playlistId}`);
    return data;
  },
};

export default api;

