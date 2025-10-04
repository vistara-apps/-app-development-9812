import React, { useState } from 'react';
import { Calendar, BarChart3, Eye, Filter } from 'lucide-react';
import Button from './ui/Button';

export default function HistoryScreen({ tests, onSelectTest }) {
  const [filter, setFilter] = useState('all');
  const [compareMode, setCompareMode] = useState(false);
  const [selectedTests, setSelectedTests] = useState([]);

  const filteredTests = tests.filter(test => {
    if (filter === 'all') return true;
    if (filter === 'high') return test.aiRetentionScore >= 80;
    if (filter === 'medium') return test.aiRetentionScore >= 60 && test.aiRetentionScore < 80;
    if (filter === 'low') return test.aiRetentionScore < 60;
    return true;
  });

  const handleTestSelect = (test) => {
    if (compareMode) {
      if (selectedTests.includes(test.id)) {
        setSelectedTests(prev => prev.filter(id => id !== test.id));
      } else if (selectedTests.length < 2) {
        setSelectedTests(prev => [...prev, test.id]);
      }
    } else {
      onSelectTest(test);
    }
  };

  const handleCompare = () => {
    if (selectedTests.length === 2) {
      const test1 = tests.find(t => t.id === selectedTests[0]);
      const test2 = tests.find(t => t.id === selectedTests[1]);
      alert(`Comparing:\nTest 1: ${test1.aiRetentionScore}/100\nTest 2: ${test2.aiRetentionScore}/100\nImprovement: ${test2.aiRetentionScore - test1.aiRetentionScore > 0 ? '+' : ''}${test2.aiRetentionScore - test1.aiRetentionScore} points`);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const getScoreBg = (score) => {
    if (score >= 80) return 'bg-success/10 border-success/20';
    if (score >= 60) return 'bg-warning/10 border-warning/20';
    return 'bg-error/10 border-error/20';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">Test History</h1>
          <p className="text-text-muted">
            {tests.length} hooks tested • Track your improvements over time
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant={compareMode ? 'default' : 'ghost'}
            onClick={() => {
              setCompareMode(!compareMode);
              setSelectedTests([]);
            }}
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            Compare
          </Button>

          {compareMode && selectedTests.length === 2 && (
            <Button onClick={handleCompare}>
              Compare Selected
            </Button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 overflow-x-auto pb-2">
        <div className="flex items-center gap-2 text-sm">
          <Filter className="w-4 h-4 text-text-muted" />
          <span className="text-text-muted whitespace-nowrap">Filter by score:</span>
        </div>
        {[
          { key: 'all', label: 'All Tests' },
          { key: 'high', label: 'High (80+)' },
          { key: 'medium', label: 'Medium (60-79)' },
          { key: 'low', label: 'Low (<60)' },
        ].map(option => (
          <Button
            key={option.key}
            variant={filter === option.key ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setFilter(option.key)}
            className="whitespace-nowrap"
          >
            {option.label}
          </Button>
        ))}
      </div>

      {/* Test Grid */}
      {filteredTests.length === 0 ? (
        <div className="glass p-12 rounded-lg text-center">
          <Eye className="w-16 h-16 text-text-muted mx-auto mb-4" />
          <h3 className="text-xl font-medium mb-2">No tests yet</h3>
          <p className="text-text-muted mb-6">
            Upload your first hook to start building your test history
          </p>
          <Button onClick={() => onSelectTest(null)}>
            Upload Your First Hook
          </Button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTests.map((test, index) => (
            <div
              key={test.id}
              className={`glass p-6 rounded-lg cursor-pointer transition-all hover:shadow-card-hover ${
                compareMode && selectedTests.includes(test.id)
                  ? 'ring-2 ring-primary bg-primary/5'
                  : ''
              }`}
              onClick={() => handleTestSelect(test)}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Video Thumbnail */}
              <div className="aspect-video bg-surface rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-xl">▶️</span>
                  </div>
                  <div className="text-xs text-text-muted">{test.duration}s Hook</div>
                </div>
              </div>

              {/* Score and Date */}
              <div className="flex items-center justify-between mb-3">
                <div className={`px-3 py-1 rounded-full border ${getScoreBg(test.aiRetentionScore)}`}>
                  <span className={`text-sm font-medium ${getScoreColor(test.aiRetentionScore)}`}>
                    {test.aiRetentionScore}/100
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs text-text-muted">
                  <Calendar className="w-3 h-3" />
                  {new Date(test.createdAt).toLocaleDateString()}
                </div>
              </div>

              {/* Test Type */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-muted capitalize">{test.type} Test</span>
                {compareMode && (
                  <div className="text-primary font-medium">
                    {selectedTests.includes(test.id) ? 'Selected' : 'Select'}
                  </div>
                )}
              </div>

              {/* Quick Preview of Top Suggestion */}
              {test.aiSuggestions && test.aiSuggestions[0] && (
                <div className="mt-3 pt-3 border-t border-border/50">
                  <p className="text-xs text-text-muted line-clamp-2">
                    💡 {test.aiSuggestions[0]}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Stats Summary */}
      {tests.length > 0 && (
        <div className="glass p-6 rounded-lg">
          <h3 className="font-semibold mb-4">Your Progress</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{tests.length}</div>
              <div className="text-sm text-text-muted">Total Tests</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">
                {Math.round(tests.reduce((sum, test) => sum + test.aiRetentionScore, 0) / tests.length)}
              </div>
              <div className="text-sm text-text-muted">Avg Score</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-success">
                {Math.max(...tests.map(t => t.aiRetentionScore))}
              </div>
              <div className="text-sm text-text-muted">Best Score</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-warning">
                {tests.length > 1 
                  ? `${tests[0].aiRetentionScore - tests[tests.length - 1].aiRetentionScore > 0 ? '+' : ''}${tests[0].aiRetentionScore - tests[tests.length - 1].aiRetentionScore}`
                  : '0'
                }
              </div>
              <div className="text-sm text-text-muted">Recent Trend</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}