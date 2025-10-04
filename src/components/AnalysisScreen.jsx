import React, { useState, useEffect } from 'react';
import { Share2, MessageSquare, RotateCcw, Zap, Eye, Clock } from 'lucide-react';
import Button from './ui/Button';
import ScoreCard from './ui/ScoreCard';
import VideoPlayer from './ui/VideoPlayer';

export default function AnalysisScreen({ test, onRequestFeedback, onNewTest }) {
  const [score, setScore] = useState(0);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Animate score count-up
  useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0;
      const target = test.aiRetentionScore;
      const increment = target / 30; // Animate over ~1.5s
      
      const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
          setScore(target);
          clearInterval(counter);
          setTimeout(() => setShowSuggestions(true), 500);
        } else {
          setScore(Math.floor(current));
        }
      }, 50);
    }, 500);

    return () => clearTimeout(timer);
  }, [test.aiRetentionScore]);

  const shareToFarcaster = () => {
    // Mock Farcaster Frame sharing
    alert('Hook shared to Farcaster! Your followers can now vote on your hook in-frame.');
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const getScoreGradient = (score) => {
    if (score >= 80) return 'from-success to-accent';
    if (score >= 60) return 'from-warning to-primary';
    return 'from-error to-primary';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold">Your Hook Analysis</h1>
        <p className="text-text-muted">
          AI-powered insights to optimize your hook before publishing
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Video Preview */}
        <div className="space-y-6">
          <VideoPlayer 
            video={{ url: test.videoUrl, name: 'Hook Analysis' }}
            showDuration={true}
          />
          
          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="glass p-4 rounded-lg text-center">
              <Clock className="w-5 h-5 text-text-muted mx-auto mb-2" />
              <div className="text-lg font-semibold">{test.duration}s</div>
              <div className="text-xs text-text-muted">Duration</div>
            </div>
            <div className="glass p-4 rounded-lg text-center">
              <Eye className="w-5 h-5 text-text-muted mx-auto mb-2" />
              <div className="text-lg font-semibold">85%</div>
              <div className="text-xs text-text-muted">Face Time</div>
            </div>
            <div className="glass p-4 rounded-lg text-center">
              <Zap className="w-5 h-5 text-text-muted mx-auto mb-2" />
              <div className="text-lg font-semibold">High</div>
              <div className="text-xs text-text-muted">Energy</div>
            </div>
          </div>
        </div>

        {/* Analysis Results */}
        <div className="space-y-6">
          {/* Score Card */}
          <ScoreCard 
            score={score}
            confidence={test.aiConfidenceInterval}
            className="animate-count-up"
          />

          {/* AI Suggestions */}
          {showSuggestions && (
            <div className="glass p-6 rounded-lg space-y-4 animate-slide-up">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                AI Suggestions
              </h3>
              
              <div className="space-y-3">
                {test.aiSuggestions.map((suggestion, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 bg-surface/50 rounded-lg"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-medium text-primary">{index + 1}</span>
                    </div>
                    <p className="text-sm leading-relaxed">{suggestion}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button 
              onClick={shareToFarcaster}
              className="w-full animate-glow-pulse"
              size="lg"
            >
              <Share2 className="w-5 h-5 mr-2" />
              Share to Farcaster
            </Button>
            
            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant="secondary"
                onClick={onRequestFeedback}
                className="flex-1"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Get Peer Feedback
              </Button>
              
              <Button 
                variant="ghost"
                onClick={onNewTest}
                className="flex-1"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Test Another
              </Button>
            </div>
          </div>

          {/* Benchmark Comparison */}
          <div className="glass p-4 rounded-lg">
            <h4 className="font-medium mb-3">Benchmark Comparison</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Your Score</span>
                <span className={`font-medium ${getScoreColor(score)}`}>{score}/100</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Category Average</span>
                <span>72/100</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Percentile Rank</span>
                <span className="text-accent font-medium">
                  {score > 72 ? 'Top 25%' : score > 60 ? 'Top 50%' : 'Bottom 50%'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}