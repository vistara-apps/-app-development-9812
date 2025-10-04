import React, { useState } from 'react';
import { ThumbsUp, Star, MessageSquare } from 'lucide-react';
import Button from './Button';

export default function FeedbackCard({ feedback, className = '', style = {} }) {
  const [upvoted, setUpvoted] = useState(false);

  const handleUpvote = () => {
    setUpvoted(!upvoted);
    // In a real app, this would make an API call
  };

  return (
    <div 
      className={`glass p-4 rounded-lg space-y-3 ${className}`}
      style={style}
    >
      {/* Reviewer Info */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center text-lg">
            {feedback.reviewer.avatar}
          </div>
          <div>
            <h4 className="font-medium">@{feedback.reviewer.username}</h4>
            <div className="flex items-center gap-2 text-xs text-text-muted">
              <Star className="w-3 h-3 text-warning" />
              <span>{feedback.reviewer.reputation}% reputation</span>
            </div>
          </div>
        </div>
        
        <div className="text-xs text-text-muted">
          {new Date(feedback.createdAt).toLocaleDateString()}
        </div>
      </div>

      {/* Scores */}
      <div className="grid grid-cols-3 gap-3">
        <div className="text-center">
          <div className={`text-lg font-bold ${feedback.wouldWatch ? 'text-success' : 'text-error'}`}>
            {feedback.wouldWatch ? '✓' : '✗'}
          </div>
          <div className="text-xs text-text-muted">Would Watch</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-primary">{feedback.energyScore}/5</div>
          <div className="text-xs text-text-muted">Energy</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-accent">{feedback.clarityScore}/5</div>
          <div className="text-xs text-text-muted">Clarity</div>
        </div>
      </div>

      {/* Note */}
      {feedback.note && (
        <div className="bg-surface/50 rounded-lg p-3">
          <div className="flex items-start gap-2">
            <MessageSquare className="w-4 h-4 text-text-muted mt-0.5 flex-shrink-0" />
            <p className="text-sm leading-relaxed">{feedback.note}</p>
          </div>
        </div>
      )}

      {/* Upvote */}
      <div className="flex items-center justify-between pt-2 border-t border-border/50">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleUpvote}
          className={`text-xs ${upvoted ? 'text-primary' : 'text-text-muted'}`}
        >
          <ThumbsUp className="w-3 h-3 mr-1" />
          Helpful ({feedback.upvotes + (upvoted ? 1 : 0)})
        </Button>
        
        <div className="text-xs text-text-muted">
          {feedback.reviewer.reputation >= 90 && (
            <span className="text-warning">🏆 Top Reviewer</span>
          )}
        </div>
      </div>
    </div>
  );
}