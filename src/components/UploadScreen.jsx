import React, { useState, useRef } from 'react';
import { Upload, Play, Loader2, AlertCircle } from 'lucide-react';
import Button from './ui/Button';
import VideoPlayer from './ui/VideoPlayer';

export default function UploadScreen({ onTestComplete }) {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedVideo, setUploadedVideo] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    setError('');
    
    // Validate file type
    if (!file.type.startsWith('video/')) {
      setError('Please upload a video file (MP4, MOV, WebM)');
      return;
    }
    
    // Validate file size (50MB max)
    if (file.size > 50 * 1024 * 1024) {
      setError('File size must be under 50MB');
      return;
    }

    const videoUrl = URL.createObjectURL(file);
    setUploadedVideo({
      file,
      url: videoUrl,
      name: file.name,
      size: file.size,
    });
  };

  const analyzeHook = async () => {
    if (!uploadedVideo) return;
    
    setProcessing(true);
    
    // Simulate AI analysis with realistic delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Mock AI analysis results
    const mockResults = {
      type: 'hook',
      videoUrl: uploadedVideo.url,
      aiRetentionScore: Math.floor(Math.random() * 40) + 60, // 60-100 range
      aiConfidenceInterval: '±8%',
      aiSuggestions: [
        'Face appears at 8s — move to 2s for +12% retention',
        'Energy drops at 7s — cut to product reveal faster',
        'Add text overlay in first 3 seconds for mobile viewers'
      ],
      duration: 15,
      status: 'completed',
    };
    
    setProcessing(false);
    onTestComplete(mockResults);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Test Your Hook
        </h1>
        <p className="text-lg text-text-muted max-w-2xl mx-auto">
          Upload the first 15 seconds of your video and get AI-powered retention predictions plus peer creator feedback.
        </p>
      </div>

      {/* Upload Area */}
      <div className="max-w-2xl mx-auto">
        {!uploadedVideo ? (
          <div
            className={`relative border-2 border-dashed rounded-lg p-8 md:p-12 text-center transition-all ${
              dragActive 
                ? 'border-primary bg-primary/5' 
                : 'border-border hover:border-border/60'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              onChange={handleFileInput}
              className="hidden"
            />
            
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-surface rounded-full flex items-center justify-center">
                <Upload className="w-8 h-8 text-text-muted" />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-xl font-medium">Upload Your Hook</h3>
                <p className="text-text-muted">
                  Drag & drop your video here, or{' '}
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="text-primary hover:text-primary-hover font-medium"
                  >
                    click to browse
                  </button>
                </p>
              </div>
              
              <div className="text-sm text-text-muted space-y-1">
                <p>Supports MP4, MOV, WebM • Max 50MB</p>
                <p>Auto-trims to 15 seconds if longer</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <VideoPlayer video={uploadedVideo} />
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={analyzeHook}
                disabled={processing}
                className="flex-1 animate-glow-pulse"
                size="lg"
              >
                {processing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    Analyzing Hook...
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 mr-2" />
                    Analyze My Hook
                  </>
                )}
              </Button>
              
              <Button
                variant="ghost"
                onClick={() => {
                  setUploadedVideo(null);
                  setError('');
                }}
                disabled={processing}
              >
                Upload Different Video
              </Button>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-4 p-4 bg-error/10 border border-error/20 rounded-lg flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-error flex-shrink-0" />
            <p className="text-error text-sm">{error}</p>
          </div>
        )}
      </div>

      {/* Features Preview */}
      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
        <div className="glass p-6 rounded-lg text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🎯</span>
          </div>
          <h3 className="font-semibold mb-2">AI Retention Score</h3>
          <p className="text-sm text-text-muted">
            Get a 0-100 retention prediction with specific improvement suggestions
          </p>
        </div>
        
        <div className="glass p-6 rounded-lg text-center">
          <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">👥</span>
          </div>
          <h3 className="font-semibold mb-2">Peer Feedback</h3>
          <p className="text-sm text-text-muted">
            Get honest feedback from creators in your niche within 2 hours
          </p>
        </div>
        
        <div className="glass p-6 rounded-lg text-center">
          <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">📈</span>
          </div>
          <h3 className="font-semibold mb-2">Track Iterations</h3>
          <p className="text-sm text-text-muted">
            A/B test different versions and build your personal hook playbook
          </p>
        </div>
      </div>
    </div>
  );
}