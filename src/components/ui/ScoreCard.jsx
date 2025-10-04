import React from 'react';

export default function ScoreCard({ score, confidence, className = '' }) {
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const getGradientClass = (score) => {
    if (score >= 80) return 'from-success to-accent';
    if (score >= 60) return 'from-warning to-primary';
    return 'from-error to-primary';
  };

  return (
    <div className={`glass p-8 rounded-lg text-center ${className}`}>
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-text-muted">Retention Score</h3>
        
        {/* Gradient Ring with Score */}
        <div className="relative mx-auto">
          <div className={`gradient-ring w-32 h-32 bg-gradient-to-br ${getGradientClass(score)}`}>
            <div className="flex flex-col items-center justify-center">
              <span className={`text-3xl font-bold ${getScoreColor(score)}`}>
                {score}
              </span>
              <span className="text-sm text-text-muted">/100</span>
            </div>
          </div>
        </div>
        
        {/* Confidence Interval */}
        <div className="space-y-1">
          <p className="text-sm text-text-muted">Confidence Interval</p>
          <p className="font-medium">{confidence}</p>
        </div>
        
        {/* Score Description */}
        <div className="pt-4 border-t border-border/50">
          <p className="text-sm text-text-muted">
            {score >= 80 && "Excellent hook! Very likely to retain viewers."}
            {score >= 60 && score < 80 && "Good hook with room for improvement."}
            {score < 60 && "Hook needs work to improve retention."}
          </p>
        </div>
      </div>
    </div>
  );
}