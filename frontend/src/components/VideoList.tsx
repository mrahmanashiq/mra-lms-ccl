'use client';

import React from 'react';
import { Play, CheckCircle, Clock } from 'lucide-react';
import type { Video } from '@/types';

interface VideoListProps {
  videos: Video[];
  currentVideoId?: string;
  onVideoSelect: (video: Video) => void;
}

export default function VideoList({ videos, currentVideoId, onVideoSelect }: VideoListProps) {
  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-2">
      {videos.map((video, index) => {
        const isActive = video._id === currentVideoId;
        const isCompleted = video.progress?.completed || false;

        return (
          <div
            key={video._id}
            onClick={() => onVideoSelect(video)}
            className={`
              p-4 rounded-lg border cursor-pointer transition-all
              ${isActive 
                ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 dark:border-blue-500' 
                : 'bg-white dark:bg-dark-card border-gray-200 dark:border-dark-border hover:border-gray-300 dark:hover:border-gray-600'
              }
            `}
          >
            <div className="flex items-start space-x-3">
              {/* Video Number/Status */}
              <div className="flex-shrink-0 mt-1">
                {isCompleted ? (
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                ) : (
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                    ${isActive 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-200 dark:bg-dark-hover text-gray-600 dark:text-gray-400'
                    }
                  `}>
                    {index + 1}
                  </div>
                )}
              </div>

              {/* Video Info */}
              <div className="flex-1 min-w-0">
                <h4 className={`
                  text-sm font-medium line-clamp-2 mb-1
                  ${isActive 
                    ? 'text-blue-600 dark:text-blue-400' 
                    : 'text-gray-900 dark:text-white'
                  }
                `}>
                  {video.title}
                </h4>

                <div className="flex items-center space-x-3 text-xs text-gray-500 dark:text-gray-400">
                  {video.duration > 0 && (
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{formatDuration(video.duration)}</span>
                    </div>
                  )}

                  {isCompleted && (
                    <span className="text-green-600 dark:text-green-400 font-medium">
                      Completed
                    </span>
                  )}
                </div>

                {video.progress?.notes && (
                  <p className="mt-2 text-xs text-gray-600 dark:text-gray-400 line-clamp-1">
                    📝 {video.progress.notes}
                  </p>
                )}
              </div>

              {/* Play Icon */}
              {!isCompleted && (
                <div className="flex-shrink-0 mt-1">
                  <Play className={`
                    w-5 h-5
                    ${isActive ? 'text-blue-500' : 'text-gray-400 dark:text-gray-600'}
                  `} />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

