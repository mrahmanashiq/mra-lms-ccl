'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Info } from 'lucide-react';
import Header from '@/components/Header';
import CourseCard from '@/components/CourseCard';
import type { Course } from '@/types';
import { courseAPI } from '@/lib/api';
import { useApp } from '@/context/AppContext';
import { extractPlaylistId } from '@/lib/youtubeUtils';

export default function Home() {
  const router = useRouter();
  const { loading } = useApp();
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddCourse, setShowAddCourse] = useState(false);
  const [newCourse, setNewCourse] = useState({
    title: '',
    description: '',
    category: 'Programming',
    thumbnail: '',
    youtubePlaylistId: '',
  });
  const [playlistInput, setPlaylistInput] = useState('');
  const [extractedPlaylistId, setExtractedPlaylistId] = useState<string | null>(null);

  useEffect(() => {
    if (!loading) {
      fetchCourses();
    }
  }, [loading]);

  const fetchCourses = async () => {
    try {
      const coursesData = await courseAPI.getAll();
      setCourses(coursesData);
    } catch (error) {
      console.error('Failed to fetch courses:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlaylistInputChange = (value: string) => {
    setPlaylistInput(value);
    const extracted = extractPlaylistId(value);
    setExtractedPlaylistId(extracted);
    setNewCourse({ ...newCourse, youtubePlaylistId: extracted || '' });
  };

  const handleAddCourse = async () => {
    if (!newCourse.title) return;

    try {
      await courseAPI.create(newCourse);
      await fetchCourses();
      setNewCourse({
        title: '',
        description: '',
        category: 'Programming',
        thumbnail: '',
        youtubePlaylistId: '',
      });
      setPlaylistInput('');
      setExtractedPlaylistId(null);
      setShowAddCourse(false);
    } catch (error) {
      console.error('Failed to add course:', error);
    }
  };

  if (loading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              My Courses
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Track your learning progress across all your courses
            </p>
          </div>

          <button
            onClick={() => setShowAddCourse(!showAddCourse)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Add Course</span>
          </button>
        </div>

        {/* Add Course Form */}
        {showAddCourse && (
          <div className="mb-8 p-6 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-lg">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Add New Course
            </h3>
            <div className="space-y-4">
              <input
                type="text"
                value={newCourse.title}
                onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                placeholder="Course title *"
                className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-white placeholder-gray-400"
              />
              <textarea
                value={newCourse.description}
                onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                placeholder="Course description"
                className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-white placeholder-gray-400 resize-none"
                rows={3}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={newCourse.category}
                  onChange={(e) => setNewCourse({ ...newCourse, category: e.target.value })}
                  placeholder="Category"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-white placeholder-gray-400"
                />
                <input
                  type="text"
                  value={newCourse.thumbnail}
                  onChange={(e) => setNewCourse({ ...newCourse, thumbnail: e.target.value })}
                  placeholder="Thumbnail URL (optional)"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-white placeholder-gray-400"
                />
              </div>
              <div>
                <input
                  type="text"
                  value={playlistInput}
                  onChange={(e) => handlePlaylistInputChange(e.target.value)}
                  placeholder="YouTube Playlist Link or ID (optional)"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-white placeholder-gray-400"
                />
                {extractedPlaylistId && (
                  <div className="mt-2 flex items-start space-x-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Info className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <div className="text-xs text-blue-700 dark:text-blue-300">
                      <div className="font-medium">Extracted Playlist ID:</div>
                      <div className="font-mono text-blue-600 dark:text-blue-400 mt-1">{extractedPlaylistId}</div>
                    </div>
                  </div>
                )}
                {playlistInput && !extractedPlaylistId && (
                  <div className="mt-2 flex items-start space-x-2 p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <Info className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <div className="text-xs text-yellow-700 dark:text-yellow-300">
                      Could not extract playlist ID. Make sure you paste a valid YouTube playlist URL or ID.
                    </div>
                  </div>
                )}
                <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  💡 Paste the full playlist URL (e.g., https://www.youtube.com/playlist?list=PLxxxxx) or just the Playlist ID
                </div>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={handleAddCourse}
                  className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                >
                  Save Course
                </button>
                <button
                  onClick={() => setShowAddCourse(false)}
                  className="px-6 py-2 bg-gray-300 dark:bg-dark-hover hover:bg-gray-400 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Courses Grid */}
        {courses.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No courses yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Start by adding your first course
            </p>
            <button
              onClick={() => setShowAddCourse(true)}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
            >
              Add Your First Course
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <CourseCard
                key={course._id}
                course={course}
                onClick={() => router.push(`/course/${course._id}`)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

