import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Clock } from 'lucide-react';

export default function VideoPlayer({ video, showDuration = false }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef(null);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e) => {
    if (videoRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const pos = (e.clientX - rect.left) / rect.width;
      videoRef.current.currentTime = pos * duration;
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="relative group">
      {/* Video Element */}
      <div className="relative aspect-video bg-surface rounded-lg overflow-hidden">
        {video?.url ? (
          <video
            ref={videoRef}
            src={video.url}
            className="w-full h-full object-cover"
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={() => setIsPlaying(false)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <Play className="w-8 h-8 text-primary" />
              </div>
              <p className="text-sm text-text-muted">Video Preview</p>
            </div>
          </div>
        )}

        {/* 15s Indicator */}
        {showDuration && (
          <div className="absolute top-4 right-4 px-2 py-1 bg-black/70 rounded-full text-xs font-medium flex items-center gap-1">
            <Clock className="w-3 h-3" />
            15s
          </div>
        )}

        {/* Controls Overlay */}
        {video?.url && (
          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <button
              onClick={handlePlayPause}
              className="w-16 h-16 bg-black/50 rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
            >
              {isPlaying ? (
                <Pause className="w-8 h-8 text-white" />
              ) : (
                <Play className="w-8 h-8 text-white ml-1" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Video Controls */}
      {video?.url && (
        <div className="mt-3 space-y-2">
          {/* Progress Bar */}
          <div 
            className="w-full h-1 bg-surface rounded-full cursor-pointer"
            onClick={handleSeek}
          >
            <div 
              className="h-full bg-primary rounded-full transition-all"
              style={{ width: duration ? `${(currentTime / duration) * 100}%` : '0%' }}
            />
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-3">
              <button
                onClick={handlePlayPause}
                className="flex items-center gap-1 text-text-muted hover:text-text transition-colors"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isPlaying ? 'Pause' : 'Play'}
              </button>
              
              <button
                onClick={handleMute}
                className="flex items-center gap-1 text-text-muted hover:text-text transition-colors"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>

            <div className="text-text-muted">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
          </div>
        </div>
      )}

      {/* File Info */}
      {video?.name && (
        <div className="mt-3 text-sm text-text-muted">
          <p className="truncate">{video.name}</p>
          {video.size && (
            <p className="text-xs">{(video.size / (1024 * 1024)).toFixed(1)} MB</p>
          )}
        </div>
      )}
    </div>
  );
}