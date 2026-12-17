import { useEffect, useRef, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import type { Stripe, StripeElements } from '@stripe/stripe-js';
import { X } from 'lucide-react';
import Button from '../../ui/Button';

interface StripeError {
  message?: string;
  type?: string;
  code?: string;
  decline_code?: string;
  param?: string;
}

interface StripePaymentModalProps {
  isOpen: boolean;
  clientSecret: string;
  onClose: () => void;
  onSuccess: () => void;
  onError: (error: StripeError) => void;
}

export const StripePaymentModal: React.FC<StripePaymentModalProps> = ({
  isOpen,
  clientSecret,
  onClose,
  onSuccess,
  onError,
}) => {
  const cardContainerRef = useRef<HTMLDivElement>(null);
  const [stripe, setStripe] = useState<Stripe | null>(null);
  const [elements, setElements] = useState<StripeElements | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initStripe = async () => {
      const stripeInstance = await loadStripe(
        import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || ''
      );
      setStripe(stripeInstance);
      if (stripeInstance) {
        setElements(stripeInstance.elements());
      }
    };
    initStripe();
  }, []);

  useEffect(() => {
    if (elements && cardContainerRef.current) {
      const card = elements.create('card', {
        style: {
          base: {
            fontSize: '16px',
            color: '#363B54',
            fontFamily: '"Cormorant Garamond", serif',
            '::placeholder': { color: '#94A3B8' },
          },
        },
      });
      card.mount(cardContainerRef.current);
    }
  }, [elements]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const cardElement = elements.getElement('card');
    if (!cardElement) {
      setError('Card element not found. Please try again.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { paymentMethod, error: pmError } =
        await stripe.createPaymentMethod({
          type: 'card',
          card: cardElement,
        });

      if (pmError) throw pmError;

      const { error: confirmError } = await (stripe as any).confirmPayment({
        clientSecret,
        elements,
        confirmParams: {
          payment_method: paymentMethod.id,
        },
        redirect: 'if_required',
      });

      if (confirmError) throw confirmError;

      onSuccess();
    } catch (err) {
      const stripeError = err as StripeError;
      setError(stripeError.message || 'Payment failed. Please try again.');
      onError(stripeError);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm font-cormorant">
      <div
        className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E5E7EB] my-8 text-left animate-in fade-in zoom-in duration-200"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111827]">
            Secure Card Payment
          </h2>
          <p className="text-sm sm:text-base text-[#6B7280] mt-1">
            Enter your card details to complete the order.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-100 text-red-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-2">
              Card Details
            </label>
            <div
              ref={cardContainerRef}
              className="h-12 w-full rounded-xl border border-[#E5E7EB] bg-white p-3 focus-within:border-[#013220] focus-within:ring-1 focus-within:ring-[#013220]/50 transition"
            />
          </div>

          <Button
            type="submit"
            disabled={loading || !stripe}
            className="w-full py-4"
            loading={loading}
          >
            {loading ? 'Processing Payment…' : 'Pay Now'}
          </Button>
        </form>

        <p className="mt-4 text-xs text-[#6B7280] text-center">
          Powered by Stripe. Your payment is securely processed.
        </p>
      </div>
    </div>
  );
};

export default StripePaymentModal;