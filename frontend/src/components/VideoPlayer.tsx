'use client';

import React, { useState, useEffect } from 'react';
import YouTube, { YouTubeProps, YouTubeEvent } from 'react-youtube';
import { CheckCircle, Circle, FileText, Link as LinkIcon, Plus, X, ExternalLink, AlertCircle } from 'lucide-react';
import type { Video, Resource } from '@/types';
import { progressAPI, resourceAPI } from '@/lib/api';
import { useApp } from '@/context/AppContext';

interface VideoPlayerProps {
  video: Video;
  courseId: string;
  onComplete: () => void;
}

export default function VideoPlayer({ video, courseId, onComplete }: VideoPlayerProps) {
  const { user } = useApp();
  const [isCompleted, setIsCompleted] = useState(video.progress?.completed || false);
  const [notes, setNotes] = useState(video.progress?.notes || '');
  const [resources, setResources] = useState<Resource[]>([]);
  const [showAddResource, setShowAddResource] = useState(false);
  const [newResource, setNewResource] = useState({ type: 'link' as 'link' | 'pdf' | 'file', title: '', url: '' });
  const [playerError, setPlayerError] = useState<{ code: number; message: string } | null>(null);

  useEffect(() => {
    setIsCompleted(video.progress?.completed || false);
    setNotes(video.progress?.notes || '');
    setPlayerError(null); // Clear error when video changes
    fetchResources();
  }, [video]);

  const fetchResources = async () => {
    try {
      const resourcesData = await resourceAPI.getByVideo(video._id);
      setResources(resourcesData);
    } catch (error) {
      console.error('Failed to fetch resources:', error);
    }
  };

  const handleToggleComplete = async () => {
    if (!user) return;

    try {
      await progressAPI.update({
        userId: user._id,
        videoId: video._id,
        courseId,
        completed: !isCompleted,
      });
      setIsCompleted(!isCompleted);
      onComplete();
    } catch (error) {
      console.error('Failed to toggle completion:', error);
    }
  };

  const handleSaveNotes = async () => {
    if (!user) return;

    try {
      await progressAPI.updateNotes(user._id, video._id, courseId, notes);
    } catch (error) {
      console.error('Failed to save notes:', error);
    }
  };

  const handleAddResource = async () => {
    if (!user || !newResource.title || !newResource.url) return;

    try {
      await resourceAPI.create({
        videoId: video._id,
        userId: user._id,
        type: newResource.type,
        title: newResource.title,
        url: newResource.url,
      });
      await fetchResources();
      setNewResource({ type: 'link', title: '', url: '' });
      setShowAddResource(false);
    } catch (error) {
      console.error('Failed to add resource:', error);
    }
  };

  const handleDeleteResource = async (id: string) => {
    try {
      await resourceAPI.delete(id);
      await fetchResources();
    } catch (error) {
      console.error('Failed to delete resource:', error);
    }
  };

  const handlePlayerError = (event: YouTubeEvent) => {
    const errorCode = event.data;
    let errorMessage = 'An error occurred while loading the video.';
    
    // YouTube error codes
    switch (errorCode) {
      case 100: // Video not found
        errorMessage = 'Video not found. Please check the video ID.';
        break;
      case 101: // Video not allowed to be played in embedded players
      case 150: // Video not allowed to be played in embedded players
        errorMessage = 'This video cannot be played in embedded players. It may be private or restricted.';
        break;
      case 103: // Error loading video
        errorMessage = 'Error loading video. Please try again.';
        break;
      default:
        errorMessage = `Video error (code: ${errorCode}). The video may be private or unavailable.`;
    }
    
    setPlayerError({ code: errorCode, message: errorMessage });
  };

  const handlePlayerReady = (event: YouTubeEvent) => {
    // Clear any previous errors when player is ready
    setPlayerError(null);
  };

  const opts: YouTubeProps['opts'] = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 0,
      modestbranding: 1,
      rel: 0,
    },
  };

  const youtubeUrl = `https://www.youtube.com/watch?v=${video.youtubeVideoId}`;

  return (
    <div className="space-y-6">
      {/* Video Player */}
      <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
        <div className="absolute inset-0 bg-black rounded-lg overflow-hidden">
          {playerError ? (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gray-900 text-white p-8">
              <AlertCircle className="w-16 h-16 text-yellow-500 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Video Cannot Be Embedded</h3>
              <p className="text-gray-300 text-center mb-6 max-w-md">
                {playerError.message}
              </p>
              <div className="space-y-3 text-center">
                <p className="text-sm text-gray-400">
                  Private videos cannot be embedded. You can still watch it on YouTube directly.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 items-center">
                  <a
                    href={youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium"
                  >
                    <ExternalLink className="w-5 h-5" />
                    <span>Watch on YouTube</span>
                  </a>
                  <a
                    href={`https://www.youtube.com/playlist?list=${video.courseId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors text-sm"
                  >
                    <span>View Playlist</span>
                  </a>
                </div>
                <div className="mt-4 p-4 bg-blue-900/30 rounded-lg text-left text-sm">
                  <p className="font-semibold mb-2">💡 To fix this:</p>
                  <ul className="list-disc list-inside space-y-1 text-gray-300">
                    <li>Change video privacy to <strong>"Unlisted"</strong> (not fully private)</li>
                    <li>Unlisted videos can be embedded and shared via link</li>
                    <li>They won't appear in search results</li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <YouTube
              videoId={video.youtubeVideoId}
              opts={opts}
              className="w-full h-full"
              onError={handlePlayerError}
              onReady={handlePlayerReady}
            />
          )}
        </div>
      </div>

      {/* Video Info */}
      <div>
        <div className="flex items-start justify-between mb-2">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {video.title}
          </h2>
          
          <button
            onClick={handleToggleComplete}
            className={`
              flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all
              ${isCompleted
                ? 'bg-green-500 hover:bg-green-600 text-white'
                : 'bg-gray-200 dark:bg-dark-hover hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300'
              }
            `}
          >
            {isCompleted ? (
              <>
                <CheckCircle className="w-5 h-5" />
                <span>Completed</span>
              </>
            ) : (
              <>
                <Circle className="w-5 h-5" />
                <span>Mark Complete</span>
              </>
            )}
          </button>
        </div>

        {video.description && (
          <p className="text-gray-600 dark:text-gray-400">
            {video.description}
          </p>
        )}
      </div>

      {/* Notes Section */}
      <div className="bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-lg p-4">
        <div className="flex items-center space-x-2 mb-3">
          <FileText className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Notes
          </h3>
        </div>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          onBlur={handleSaveNotes}
          placeholder="Add your notes here..."
          className="w-full h-32 px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-bg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
      </div>

      {/* Resources Section */}
      <div className="bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <LinkIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Resources
            </h3>
          </div>
          <button
            onClick={() => setShowAddResource(!showAddResource)}
            className="flex items-center space-x-1 px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>

        {showAddResource && (
          <div className="mb-4 p-3 bg-gray-50 dark:bg-dark-bg rounded-lg space-y-2">
            <select
              value={newResource.type}
              onChange={(e) => setNewResource({ ...newResource, type: e.target.value as any })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-900 dark:text-white"
            >
              <option value="link">Link</option>
              <option value="pdf">PDF</option>
              <option value="file">File</option>
            </select>
            <input
              type="text"
              value={newResource.title}
              onChange={(e) => setNewResource({ ...newResource, title: e.target.value })}
              placeholder="Resource title"
              className="w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-900 dark:text-white placeholder-gray-400"
            />
            <input
              type="text"
              value={newResource.url}
              onChange={(e) => setNewResource({ ...newResource, url: e.target.value })}
              placeholder="URL"
              className="w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-900 dark:text-white placeholder-gray-400"
            />
            <div className="flex space-x-2">
              <button
                onClick={handleAddResource}
                className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm transition-colors"
              >
                Save
              </button>
              <button
                onClick={() => setShowAddResource(false)}
                className="px-4 py-2 bg-gray-300 dark:bg-dark-hover hover:bg-gray-400 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-sm transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {resources.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            No resources added yet
          </p>
        ) : (
          <div className="space-y-2">
            {resources.map((resource) => (
              <div
                key={resource._id}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-dark-bg rounded-lg"
              >
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:underline flex-1"
                >
                  <LinkIcon className="w-4 h-4" />
                  <span className="text-sm">{resource.title}</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    ({resource.type})
                  </span>
                </a>
                <button
                  onClick={() => handleDeleteResource(resource._id)}
                  className="p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded text-red-500 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

