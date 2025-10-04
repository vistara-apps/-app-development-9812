import React, { useState, useEffect } from 'react';
import { ThumbsUp, ThumbsDown, Star, MessageSquare, Plus } from 'lucide-react';
import Button from './ui/Button';
import FeedbackCard from './ui/FeedbackCard';

export default function FeedbackScreen({ test, onEarnCredits }) {
  const [receivedFeedback, setReceivedFeedback] = useState([]);
  const [reviewQueue, setReviewQueue] = useState([]);
  const [currentReview, setCurrentReview] = useState(null);
  const [reviewResponse, setReviewResponse] = useState({
    wouldWatch: null,
    energyScore: 0,
    clarityScore: 0,
    note: '',
  });

  // Mock feedback data
  useEffect(() => {
    // Simulate receiving feedback over time
    const mockFeedback = [
      {
        id: 1,
        reviewer: { username: 'sarah_creates', avatar: '👩‍💼', reputation: 95 },
        wouldWatch: true,
        energyScore: 4,
        clarityScore: 5,
        note: 'Great energy! Consider cutting to the reveal 2s earlier.',
        upvotes: 3,
        createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      },
      {
        id: 2,
        reviewer: { username: 'mike_viral', avatar: '👨‍🎨', reputation: 87 },
        wouldWatch: true,
        energyScore: 5,
        clarityScore: 3,
        note: 'Love the hook but audio could be clearer.',
        upvotes: 1,
        createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
      },
      {
        id: 3,
        reviewer: { username: 'content_queen', avatar: '👸', reputation: 92 },
        wouldWatch: false,
        energyScore: 3,
        clarityScore: 4,
        note: 'Hook takes too long to get to the point.',
        upvotes: 0,
        createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      },
    ];

    // Simulate receiving feedback over time
    mockFeedback.forEach((feedback, index) => {
      setTimeout(() => {
        setReceivedFeedback(prev => [...prev, feedback]);
      }, index * 2000);
    });

    // Mock review queue
    setReviewQueue([
      {
        id: 'review-1',
        creator: 'alex_creative',
        videoUrl: '/api/placeholder/video',
        type: 'hook',
        duration: 15,
      },
      {
        id: 'review-2',
        creator: 'jenny_makes',
        videoUrl: '/api/placeholder/video',
        type: 'hook',
        duration: 12,
      },
    ]);
  }, []);

  const handleStartReview = () => {
    if (reviewQueue.length > 0) {
      setCurrentReview(reviewQueue[0]);
    }
  };

  const handleSubmitReview = () => {
    if (!currentReview || !reviewResponse.wouldWatch === null) return;

    // Submit review and earn credit
    onEarnCredits(1);
    setReviewQueue(prev => prev.slice(1));
    setCurrentReview(null);
    setReviewResponse({
      wouldWatch: null,
      energyScore: 0,
      clarityScore: 0,
      note: '',
    });

    alert('Review submitted! You earned 1 feedback credit.');
  };

  const avgScores = receivedFeedback.length > 0 ? {
    energy: (receivedFeedback.reduce((sum, f) => sum + f.energyScore, 0) / receivedFeedback.length).toFixed(1),
    clarity: (receivedFeedback.reduce((sum, f) => sum + f.clarityScore, 0) / receivedFeedback.length).toFixed(1),
    wouldWatch: Math.round((receivedFeedback.filter(f => f.wouldWatch).length / receivedFeedback.length) * 100),
  } : null;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold">Peer Feedback</h1>
        <p className="text-text-muted">
          Get honest feedback from creators in your niche
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Received Feedback */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Your Hook Feedback</h2>
            <div className="text-sm text-text-muted">
              {receivedFeedback.length}/5 responses
            </div>
          </div>

          {avgScores && (
            <div className="glass p-6 rounded-lg">
              <h3 className="font-medium mb-4">Summary</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{avgScores.wouldWatch}%</div>
                  <div className="text-xs text-text-muted">Would Watch</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">{avgScores.energy}/5</div>
                  <div className="text-xs text-text-muted">Energy</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-warning">{avgScores.clarity}/5</div>
                  <div className="text-xs text-text-muted">Clarity</div>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {receivedFeedback.length === 0 ? (
              <div className="glass p-8 rounded-lg text-center">
                <MessageSquare className="w-12 h-12 text-text-muted mx-auto mb-4" />
                <h3 className="font-medium mb-2">Waiting for feedback...</h3>
                <p className="text-sm text-text-muted">
                  Your hook is being reviewed by 5-10 creators. Check back in a few minutes.
                </p>
              </div>
            ) : (
              receivedFeedback.map((feedback, index) => (
                <FeedbackCard 
                  key={feedback.id} 
                  feedback={feedback}
                  style={{ animationDelay: `${index * 100}ms` }}
                  className="animate-slide-up"
                />
              ))
            )}
          </div>
        </div>

        {/* Give Feedback to Earn Credits */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Earn Credits</h2>
            <div className="text-sm text-accent font-medium">
              +1 credit per review
            </div>
          </div>

          {!currentReview ? (
            <div className="glass p-6 rounded-lg text-center space-y-4">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                <Plus className="w-8 h-8 text-accent" />
              </div>
              <div>
                <h3 className="font-medium mb-2">Review Hooks to Earn Credits</h3>
                <p className="text-sm text-text-muted mb-4">
                  Help other creators by reviewing their hooks. Each review earns you 1 feedback credit.
                </p>
                <div className="text-sm bg-surface/50 rounded-lg p-3 mb-4">
                  <div className="font-medium mb-1">Available Reviews</div>
                  <div className="text-text-muted">{reviewQueue.length} hooks waiting for feedback</div>
                </div>
              </div>
              <Button onClick={handleStartReview} disabled={reviewQueue.length === 0}>
                Start Reviewing
              </Button>
            </div>
          ) : (
            <div className="glass p-6 rounded-lg space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Review Hook</h3>
                <div className="text-sm text-text-muted">@{currentReview.creator}</div>
              </div>

              {/* Mock Video Player */}
              <div className="aspect-video bg-surface rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-2xl">▶️</span>
                  </div>
                  <div className="text-sm text-text-muted">15s Hook Video</div>
                </div>
              </div>

              {/* Review Form */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Would you keep watching?</label>
                  <div className="flex gap-2">
                    <Button
                      variant={reviewResponse.wouldWatch === true ? 'default' : 'ghost'}
                      onClick={() => setReviewResponse(prev => ({ ...prev, wouldWatch: true }))}
                      size="sm"
                    >
                      <ThumbsUp className="w-4 h-4 mr-1" />
                      Yes
                    </Button>
                    <Button
                      variant={reviewResponse.wouldWatch === false ? 'default' : 'ghost'}
                      onClick={() => setReviewResponse(prev => ({ ...prev, wouldWatch: false }))}
                      size="sm"
                    >
                      <ThumbsDown className="w-4 h-4 mr-1" />
                      No
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Energy (1-5)</label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(num => (
                        <Button
                          key={num}
                          variant={reviewResponse.energyScore >= num ? 'default' : 'ghost'}
                          onClick={() => setReviewResponse(prev => ({ ...prev, energyScore: num }))}
                          size="sm"
                          className="w-8 h-8 p-0"
                        >
                          <Star className="w-3 h-3" />
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Clarity (1-5)</label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(num => (
                        <Button
                          key={num}
                          variant={reviewResponse.clarityScore >= num ? 'default' : 'ghost'}
                          onClick={() => setReviewResponse(prev => ({ ...prev, clarityScore: num }))}
                          size="sm"
                          className="w-8 h-8 p-0"
                        >
                          <Star className="w-3 h-3" />
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Quick note (optional)</label>
                  <textarea
                    value={reviewResponse.note}
                    onChange={(e) => setReviewResponse(prev => ({ ...prev, note: e.target.value }))}
                    placeholder="One sentence feedback..."
                    className="w-full p-3 bg-surface border border-border rounded-lg text-sm resize-none"
                    rows={2}
                    maxLength={140}
                  />
                  <div className="text-xs text-text-muted mt-1">
                    {reviewResponse.note.length}/140
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={handleSubmitReview}
                    disabled={reviewResponse.wouldWatch === null}
                    className="flex-1"
                  >
                    Submit Review
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => setCurrentReview(null)}
                  >
                    Skip
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}