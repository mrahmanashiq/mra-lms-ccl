'use client';

import React, { useEffect, useState } from 'react';
import { BookOpen, Play, CheckCircle } from 'lucide-react';
import type { Course, CourseProgress } from '@/types';
import { courseAPI } from '@/lib/api';
import { useApp } from '@/context/AppContext';

interface CourseCardProps {
  course: Course;
  onClick: () => void;
}

export default function CourseCard({ course, onClick }: CourseCardProps) {
  const { user } = useApp();
  const [progress, setProgress] = useState<CourseProgress | null>(null);

  useEffect(() => {
    const fetchProgress = async () => {
      if (user) {
        try {
          const progressData = await courseAPI.getProgress(course._id, user._id);
          setProgress(progressData);
        } catch (error) {
          console.error('Failed to fetch progress:', error);
        }
      }
    };

    fetchProgress();
  }, [course._id, user]);

  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-lg overflow-hidden hover:shadow-lg dark:hover:shadow-2xl transition-all cursor-pointer group"
    >
      {/* Thumbnail */}
      <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
        {course.thumbnail ? (
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <BookOpen className="w-16 h-16 text-white opacity-50" />
        )}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
          <Play className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-all" />
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">
            {course.title}
          </h3>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-4">
          {course.description || 'No description available'}
        </p>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
            <Play className="w-4 h-4" />
            <span>{course.totalVideos} videos</span>
          </div>

          {progress && progress.totalVideos > 0 && (
            <div className="flex items-center space-x-1 text-green-600 dark:text-green-400">
              <CheckCircle className="w-4 h-4" />
              <span>{progress.completedVideos}/{progress.totalVideos}</span>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        {progress && progress.totalVideos > 0 && (
          <div className="mt-3">
            <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
              <span>Progress</span>
              <span>{progress.progressPercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-dark-hover rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all"
                style={{ width: `${progress.progressPercentage}%` }}
              />
            </div>
          </div>
        )}

        {/* Category */}
        <div className="mt-3">
          <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded">
            {course.category}
          </span>
        </div>
      </div>
    </div>
  );
}

