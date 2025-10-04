import React, { useState } from 'react';
import { Trophy, Medal, Star, TrendingUp } from 'lucide-react';
import Button from './ui/Button';

export default function LeaderboardScreen() {
  const [activeTab, setActiveTab] = useState('scores');

  const topScores = [
    { rank: 1, username: 'viral_sarah', score: 96, niche: 'Finance', avatar: '👩‍💼' },
    { rank: 2, username: 'mike_creates', score: 94, niche: 'Tech', avatar: '👨‍💻' },
    { rank: 3, username: 'content_queen', score: 92, niche: 'Lifestyle', avatar: '👸' },
    { rank: 4, username: 'hook_master', score: 89, niche: 'Business', avatar: '🧑‍💼' },
    { rank: 5, username: 'creative_alex', score: 87, niche: 'Art', avatar: '🎨' },
    { rank: 6, username: 'trend_setter', score: 85, niche: 'Fashion', avatar: '💃' },
    { rank: 7, username: 'video_pro', score: 83, niche: 'Education', avatar: '🎓' },
    { rank: 8, username: 'growth_guru', score: 81, niche: 'Marketing', avatar: '📈' },
  ];

  const topReviewers = [
    { rank: 1, username: 'feedback_pro', reputation: 98, reviews: 247, badges: ['🏆', '⭐', '🎯'] },
    { rank: 2, username: 'honest_critic', reputation: 95, reviews: 189, badges: ['🥈', '⭐', '💬'] },
    { rank: 3, username: 'helpful_creator', reputation: 92, reviews: 156, badges: ['🥉', '⭐'] },
    { rank: 4, username: 'wise_reviewer', reputation: 89, reviews: 134, badges: ['⭐', '💎'] },
    { rank: 5, username: 'insightful_mind', reputation: 87, reviews: 112, badges: ['⭐'] },
  ];

  const weeklyChampion = {
    username: 'viral_sarah',
    score: 96,
    hook: 'Finance tip hook',
    views: '2.3M',
    avatar: '👩‍💼',
  };

  const getRankIcon = (rank) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-warning" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Medal className="w-5 h-5 text-orange-400" />;
    return <span className="text-text-muted font-medium">#{rank}</span>;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold">Leaderboards</h1>
        <p className="text-text-muted">
          Top performers and most helpful community members
        </p>
      </div>

      {/* Weekly Champion */}
      <div className="glass p-6 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
        <div className="flex items-center gap-3 mb-4">
          <Trophy className="w-6 h-6 text-warning" />
          <h2 className="text-xl font-semibold">Hook of the Week</h2>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-2xl">
            {weeklyChampion.avatar}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold">@{weeklyChampion.username}</h3>
              <div className="px-2 py-1 bg-warning/20 text-warning text-xs rounded-full">
                Champion
              </div>
            </div>
            <p className="text-sm text-text-muted">{weeklyChampion.hook}</p>
            <div className="flex items-center gap-4 mt-2 text-sm">
              <span className="text-primary font-medium">{weeklyChampion.score}/100</span>
              <span className="text-text-muted">{weeklyChampion.views} views</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <Button
          variant={activeTab === 'scores' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('scores')}
        >
          <TrendingUp className="w-4 h-4 mr-2" />
          Top Scores
        </Button>
        <Button
          variant={activeTab === 'reviewers' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('reviewers')}
        >
          <Star className="w-4 h-4 mr-2" />
          Top Reviewers
        </Button>
      </div>

      {/* Leaderboard Content */}
      {activeTab === 'scores' && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Highest Hook Scores (This Month)</h3>
          <div className="space-y-3">
            {topScores.map((user, index) => (
              <div
                key={user.username}
                className={`glass p-4 rounded-lg flex items-center gap-4 transition-all hover:shadow-card-hover ${
                  user.rank <= 3 ? 'ring-1 ring-primary/20' : ''
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center justify-center w-8">
                  {getRankIcon(user.rank)}
                </div>
                
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center text-xl">
                  {user.avatar}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium">@{user.username}</h4>
                    <span className="px-2 py-1 bg-surface text-xs rounded-full text-text-muted">
                      {user.niche}
                    </span>
                  </div>
                  <div className="text-sm text-text-muted">
                    Hook Retention Score
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">{user.score}</div>
                  <div className="text-xs text-text-muted">/100</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'reviewers' && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Most Helpful Reviewers</h3>
          <div className="space-y-3">
            {topReviewers.map((reviewer, index) => (
              <div
                key={reviewer.username}
                className={`glass p-4 rounded-lg flex items-center gap-4 transition-all hover:shadow-card-hover ${
                  reviewer.rank <= 3 ? 'ring-1 ring-accent/20' : ''
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center justify-center w-8">
                  {getRankIcon(reviewer.rank)}
                </div>
                
                <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-accent" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium">@{reviewer.username}</h4>
                    <div className="flex gap-1">
                      {reviewer.badges.map((badge, i) => (
                        <span key={i} className="text-sm">{badge}</span>
                      ))}
                    </div>
                  </div>
                  <div className="text-sm text-text-muted">
                    {reviewer.reviews} helpful reviews given
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-2xl font-bold text-accent">{reviewer.reputation}</div>
                  <div className="text-xs text-text-muted">reputation</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Join the Competition */}
      <div className="glass p-6 rounded-lg text-center">
        <Trophy className="w-12 h-12 text-warning mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">Join the Competition</h3>
        <p className="text-text-muted mb-4">
          Upload hooks and give feedback to climb the leaderboards. Top performers get featured and earn exclusive badges.
        </p>
        <div className="grid sm:grid-cols-2 gap-3 max-w-md mx-auto">
          <Button variant="secondary">
            Upload Hook
          </Button>
          <Button variant="secondary">
            Give Feedback
          </Button>
        </div>
      </div>
    </div>
  );
}