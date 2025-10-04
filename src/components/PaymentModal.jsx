import React, { useState } from 'react';
import { X, CreditCard, Zap } from 'lucide-react';
import Button from './ui/Button';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function PaymentModal({ onClose, onSuccess }) {
  const [selectedPlan, setSelectedPlan] = useState('bundle');
  const [loading, setLoading] = useState(false);
  const { createSession } = usePaymentContext();

  const plans = [
    {
      id: 'single',
      name: 'Single Test',
      price: '$2',
      tests: 1,
      description: 'Perfect for trying out the platform',
    },
    {
      id: 'bundle',
      name: 'Test Bundle',
      price: '$10',
      tests: 5,
      description: 'Best value - Save 50%',
      badge: 'Popular',
    },
  ];

  const handlePurchase = async () => {
    setLoading(true);
    try {
      await createSession();
      onSuccess();
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="glass max-w-md w-full rounded-lg p-6 animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Purchase Tests</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-hover transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Plans */}
        <div className="space-y-3 mb-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative p-4 rounded-lg border cursor-pointer transition-all ${
                selectedPlan === plan.id
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-border/60'
              }`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.badge && (
                <div className="absolute -top-2 left-4 px-2 py-1 bg-primary text-white text-xs rounded-full">
                  {plan.badge}
                </div>
              )}
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">{plan.name}</h3>
                  <p className="text-sm text-text-muted">{plan.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold">{plan.price}</div>
                  <div className="text-sm text-text-muted">{plan.tests} tests</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Payment Info */}
        <div className="bg-surface/50 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Micro-payment via Base</span>
          </div>
          <p className="text-xs text-text-muted">
            Secure blockchain payment using USDC or ETH. First transaction is gasless!
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button variant="ghost" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button
            onClick={handlePurchase}
            disabled={loading}
            className="flex-1"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2" />
                Processing...
              </>
            ) : (
              <>
                <CreditCard className="w-4 h-4 mr-2" />
                Pay {plans.find(p => p.id === selectedPlan)?.price}
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}