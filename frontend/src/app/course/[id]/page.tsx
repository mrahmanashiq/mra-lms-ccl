'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Plus, Trash2, Info } from 'lucide-react';
import Header from '@/components/Header';
import VideoList from '@/components/VideoList';
import VideoPlayer from '@/components/VideoPlayer';
import type { Course, Video } from '@/types';
import { courseAPI, videoAPI, youtubeAPI } from '@/lib/api';
import { useApp } from '@/context/AppContext';
import { extractVideoId } from '@/lib/youtubeUtils';

export default function CoursePage() {
  const router = useRouter();
  const params = useParams();
  const { user, loading } = useApp();
  const courseId = params.id as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [videos, setVideos] = useState<Video[]>([]);
  const [currentVideo, setCurrentVideo] = useState<Video | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddVideo, setShowAddVideo] = useState(false);
  const [newVideo, setNewVideo] = useState({
    title: '',
    description: '',
    youtubeVideoId: '',
    duration: 0,
  });
  const [videoInput, setVideoInput] = useState('');
  const [extractedVideoId, setExtractedVideoId] = useState<string | null>(null);
  const [isImporting, setIsImporting] = useState(false);

  useEffect(() => {
    if (!loading && courseId) {
      fetchCourseData();
    }
  }, [loading, courseId]);

  const fetchCourseData = async () => {
    try {
      const [courseData, videosData] = await Promise.all([
        courseAPI.getById(courseId),
        user ? videoAPI.getWithProgress(courseId, user._id) : videoAPI.getByCourse(courseId),
      ]);

      setCourse(courseData);
      setVideos(videosData);
      
      if (videosData.length > 0 && !currentVideo) {
        // Find first incomplete video or default to first video
        const firstIncomplete = videosData.find(v => !v.progress?.completed);
        setCurrentVideo(firstIncomplete || videosData[0]);
      }
    } catch (error) {
      console.error('Failed to fetch course data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVideoInputChange = (value: string) => {
    setVideoInput(value);
    const extracted = extractVideoId(value);
    setExtractedVideoId(extracted);
    setNewVideo({ ...newVideo, youtubeVideoId: extracted || '' });
  };

  const handleAddVideo = async () => {
    if (!newVideo.title || !newVideo.youtubeVideoId) return;

    try {
      await videoAPI.create({
        ...newVideo,
        courseId,
        order: videos.length + 1,
      });
      await fetchCourseData();
      setNewVideo({
        title: '',
        description: '',
        youtubeVideoId: '',
        duration: 0,
      });
      setVideoInput('');
      setExtractedVideoId(null);
      setShowAddVideo(false);
    } catch (error) {
      console.error('Failed to add video:', error);
    }
  };

  const handleDeleteVideo = async (videoId: string) => {
    if (!confirm('Are you sure you want to delete this video?')) return;

    try {
      await videoAPI.delete(videoId);
      await fetchCourseData();
      if (currentVideo?._id === videoId) {
        setCurrentVideo(videos[0] || null);
      }
    } catch (error) {
      console.error('Failed to delete video:', error);
    }
  };

  const handleImportPlaylist = async () => {
    if (!course?.youtubePlaylistId) return;

    setIsImporting(true);
    try {
      const result = await youtubeAPI.importPlaylist(course._id, course.youtubePlaylistId);
      
      if (result.error && result.requiresApiKey) {
        alert('YouTube API key is required. Please add YOUTUBE_API_KEY to your backend .env file.\n\nFor private playlists, you may need to use OAuth authentication.');
      } else {
        alert(`Successfully imported ${result.imported} video(s)! ${result.skipped > 0 ? `${result.skipped} video(s) were already in the course.` : ''}`);
        await fetchCourseData();
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || error.message;
      
      if (errorMessage.includes('private') || errorMessage.includes('Cannot access')) {
        alert(`⚠️ Private Playlist Detected\n\n${errorMessage}\n\n💡 Solution: You can still manually add videos from your private playlist!\n1. Go to your YouTube playlist\n2. Copy each video URL\n3. Click the "+" button and paste the URL\n4. The system will automatically extract the video ID\n\nOr change your playlist to "Unlisted" to enable automatic import.`);
      } else {
        alert(`Failed to import videos: ${errorMessage}`);
      }
    } finally {
      setIsImporting(false);
    }
  };

  if (loading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading course...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Course not found
          </h2>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button & Course Title */}
        <div className="mb-6">
          <button
            onClick={() => router.push('/')}
            className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:underline mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Courses</span>
          </button>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {course.title}
              </h1>
              {course.description && (
                <p className="text-gray-600 dark:text-gray-400">
                  {course.description}
                </p>
              )}
            </div>
            {course.youtubePlaylistId && (
              <button
                onClick={handleImportPlaylist}
                disabled={isImporting}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white rounded-lg transition-colors"
              >
                {isImporting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Importing...</span>
                  </>
                ) : (
                  <>
                    <span>📥</span>
                    <span>Import Playlist Videos</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Video Player Section */}
          <div className="lg:col-span-2">
            {currentVideo ? (
              <VideoPlayer
                video={currentVideo}
                courseId={courseId}
                onComplete={fetchCourseData}
              />
            ) : (
              <div className="bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-lg p-12 text-center">
                <div className="text-6xl mb-4">🎥</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No videos yet
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Add your first video to get started
                </p>
              </div>
            )}
          </div>

          {/* Video List Section */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-lg p-4 sticky top-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Videos ({videos.length})
                </h3>
                <button
                  onClick={() => setShowAddVideo(!showAddVideo)}
                  className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              {showAddVideo && (
                <div className="mb-4 p-3 bg-gray-50 dark:bg-dark-bg rounded-lg space-y-2">
                  <input
                    type="text"
                    value={newVideo.title}
                    onChange={(e) => setNewVideo({ ...newVideo, title: e.target.value })}
                    placeholder="Video title *"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-900 dark:text-white placeholder-gray-400 text-sm"
                  />
                  <div>
                    <input
                      type="text"
                      value={videoInput}
                      onChange={(e) => handleVideoInputChange(e.target.value)}
                      placeholder="YouTube Video Link or ID *"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-900 dark:text-white placeholder-gray-400 text-sm"
                    />
                    {extractedVideoId && (
                      <div className="mt-1 flex items-start space-x-1 p-1.5 bg-blue-50 dark:bg-blue-900/20 rounded text-xs">
                        <Info className="w-3 h-3 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-blue-700 dark:text-blue-300">
                          Video ID: <span className="font-mono">{extractedVideoId}</span>
                        </span>
                      </div>
                    )}
                    {videoInput && !extractedVideoId && (
                      <div className="mt-1 text-xs text-yellow-600 dark:text-yellow-400">
                        ⚠️ Could not extract video ID. Check the URL format.
                      </div>
                    )}
                  </div>
                  <input
                    type="number"
                    value={newVideo.duration}
                    onChange={(e) => setNewVideo({ ...newVideo, duration: parseInt(e.target.value) || 0 })}
                    placeholder="Duration (seconds)"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-900 dark:text-white placeholder-gray-400 text-sm"
                  />
                  <div className="flex space-x-2">
                    <button
                      onClick={handleAddVideo}
                      className="px-3 py-1.5 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm transition-colors"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setShowAddVideo(false)}
                      className="px-3 py-1.5 bg-gray-300 dark:bg-dark-hover hover:bg-gray-400 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-sm transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="max-h-[calc(100vh-300px)] overflow-y-auto">
                {videos.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400 text-sm text-center py-4">
                    No videos added yet
                  </p>
                ) : (
                  <VideoList
                    videos={videos}
                    currentVideoId={currentVideo?._id}
                    onVideoSelect={setCurrentVideo}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

