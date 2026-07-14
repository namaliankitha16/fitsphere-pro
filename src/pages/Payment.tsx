import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  CreditCard, Lock, CheckCircle2, Shield, ArrowRight, Wallet,
  AlertCircle, XCircle, Clock, Receipt, RotateCcw, Info,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import { membershipPlans as fallbackPlans } from '../data/content';
import { useContent, submitPayment } from '../api/hooks';

type PaymentMethod = 'card' | 'upi';
type PaymentStatus = 'idle' | 'processing' | 'success' | 'failed' | 'cancelled';

interface ReceiptData {
  paymentId: string;
  amount: number;
  method: PaymentMethod;
  methodLabel: string;
  date: string;
  time: string;
  plan: string;
}

// --- Validation helpers ---

function luhnCheck(num: string): boolean {
  const digits = num.replace(/\D/g, '');
  if (digits.length < 13 || !/^\d+$/.test(digits)) return false;
  let sum = 0;
  let alt = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = parseInt(digits[i], 10);
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

function formatCard(val: string): string {
  return val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(val: string): string {
  const d = val.replace(/\D/g, '').slice(0, 4);
  return d.length >= 3 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
}

function validateCardFields(
  cardNumber: string, name: string, expiry: string, cvv: string
): Record<string, string> {
  const e: Record<string, string> = {};
  const digits = cardNumber.replace(/\s/g, '');
  if (!digits) e.cardNumber = 'Card number is required';
  else if (digits.length < 16) e.cardNumber = 'Card number must be 16 digits';
  else if (!luhnCheck(digits)) e.cardNumber = 'Invalid card number — failed checksum';

  if (!name.trim()) e.name = 'Cardholder name is required';
  else if (name.trim().length < 2) e.name = 'Name is too short';

  if (!expiry) e.expiry = 'Expiry is required';
  else if (!/^\d{2}\/\d{2}$/.test(expiry)) e.expiry = 'Format must be MM/YY';
  else {
    const [mm, yy] = expiry.split('/').map(Number);
    if (mm < 1 || mm > 12) e.expiry = 'Invalid month';
    else {
      const expDate = new Date(2000 + yy, mm);
      if (expDate < new Date()) e.expiry = 'Card has expired';
    }
  }

  if (!cvv) e.cvv = 'CVV is required';
  else if (cvv.length < 3) e.cvv = 'CVV must be 3 digits';

  return e;
}

function validateUpiFields(upiId: string): Record<string, string> {
  const e: Record<string, string> = {};
  if (!upiId.trim()) e.upiId = 'UPI ID is required';
  else if (!/^[\w.\-]{2,}@[a-zA-Z]{2,}[\w.\-]*$/.test(upiId.trim()))
    e.upiId = 'Invalid UPI ID (e.g. name@oksbi)';
  return e;
}

// --- Simulation ---

function simulateProcessing(): Promise<'success' | 'failed'> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // 90% success rate for valid details in simulation
      resolve(Math.random() < 0.9 ? 'success' : 'failed');
    }, 2500);
  });
}

function generatePaymentId(): string {
  return 'FSP-' + Date.now().toString(36).toUpperCase().slice(-8);
}

// --- Component ---

export default function Payment() {
  const { data: membershipPlans } = useContent('plans', 'membership_plans', fallbackPlans);
  const [plan, setPlan] = useState(membershipPlans[1]?.name ?? 'Pro');
  const [method, setMethod] = useState<PaymentMethod>('card');

  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');
  const [upiId, setUpiId] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<PaymentStatus>('idle');
  const [receipt, setReceipt] = useState<ReceiptData | null>(null);
  const cancelRef = useRef(false);

  const selectedPlan = membershipPlans.find((p) => p.name === plan) ?? membershipPlans[0];
  const tax = Math.round(selectedPlan.price * 0.18);
  const total = selectedPlan.price + tax;

  const methodLabel = method === 'card'
    ? `Card •••• ${cardNumber.replace(/\s/g, '').slice(-4) || '----'}`
    : `UPI · ${upiId || '---'}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fieldErrors = method === 'card'
      ? validateCardFields(cardNumber, name, expiry, cvv)
      : validateUpiFields(upiId);

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setStatus('processing');
    cancelRef.current = false;

    const result = await simulateProcessing();

    if (cancelRef.current) {
      setStatus('cancelled');
      return;
    }

    if (result === 'success') {
      const now = new Date();
      const paymentId = generatePaymentId();
      setReceipt({
        paymentId,
        amount: total,
        method,
        methodLabel,
        date: now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        time: now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        plan: selectedPlan.name,
      });
      setStatus('success');
      // Try to persist — don't let DB failure affect the simulation result
      submitPayment({
        plan: selectedPlan.name,
        amount: selectedPlan.price,
        tax,
        total,
        card_name: method === 'card' ? name : null,
      }).catch(() => {});
    } else {
      setStatus('failed');
    }
  };

  const handleCancel = () => {
    cancelRef.current = true;
    setStatus('cancelled');
  };

  const handleReset = () => {
    setStatus('idle');
    setReceipt(null);
    setErrors({});
  };

  // --- Success / receipt screen ---

  if (status === 'success' && receipt) {
    return (
      <div>
        <PageHero
          badge="Simulation Mode"
          title={<>Payment <span className="text-gradient-gold">Successful</span></>}
          bgImage="https://images.pexels.com/photos/4753986/pexels-photo-4753986.jpeg?auto=compress&cs=tinysrgb&w=1920"
        />
        <section className="py-20 px-4">
          <ScrollReveal direction="scale">
            <div className="max-w-xl mx-auto glass-strong rounded-3xl p-10 border border-gold-400/20">
              <div className="text-center mb-8">
                <div className="inline-flex p-5 rounded-full bg-green-500/20 mb-4">
                  <CheckCircle2 className="h-16 w-16 text-green-400" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">Payment Complete</h2>
                <p className="text-gray-400">Your simulated payment was processed successfully.</p>
              </div>

              {/* Receipt */}
              <div className="glass rounded-2xl p-6 border border-gold-400/10 mb-6">
                <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gold-400/10">
                  <Receipt className="h-5 w-5 text-gold-400" />
                  <span className="text-white font-semibold">Transaction Receipt</span>
                </div>
                <div className="space-y-3">
                  <ReceiptRow label="Payment ID" value={receipt.paymentId} mono />
                  <ReceiptRow label="Plan" value={receipt.plan} />
                  <ReceiptRow label="Amount" value={`₹${receipt.amount.toLocaleString()}`} accent />
                  <ReceiptRow label="Payment Method" value={receipt.methodLabel} />
                  <ReceiptRow label="Date" value={receipt.date} />
                  <ReceiptRow label="Time" value={receipt.time} />
                  <ReceiptRow label="Status" value="Success" badge="green" />
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 rounded-xl bg-gold-400/5 border border-gold-400/20 mb-6">
                <Info className="h-4 w-4 text-gold-400 shrink-0" />
                <p className="text-gray-400 text-xs">
                  Simulation Mode — no real payment was processed. No charges were made.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/" className="btn-gradient px-8 py-3.5 rounded-full text-white font-semibold inline-flex items-center justify-center gap-2 group">
                  Back to Home
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button onClick={handleReset} className="px-8 py-3.5 rounded-full glass text-white font-semibold border border-gold-400/30 hover:border-gold-400 transition-all inline-flex items-center justify-center gap-2">
                  <RotateCcw className="h-4 w-4" />
                  New Payment
                </button>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </div>
    );
  }

  // --- Failed screen ---

  if (status === 'failed') {
    return (
      <div>
        <PageHero
          badge="Simulation Mode"
          title={<>Payment <span className="text-crimson-400">Failed</span></>}
          bgImage="https://images.pexels.com/photos/3761262/pexels-photo-3761262.jpeg?auto=compress&cs=tinysrgb&w=1920"
        />
        <section className="py-20 px-4">
          <ScrollReveal direction="scale">
            <div className="max-w-xl mx-auto glass-strong rounded-3xl p-10 text-center border border-crimson-400/20">
              <div className="inline-flex p-5 rounded-full bg-crimson-400/20 mb-6">
                <XCircle className="h-16 w-16 text-crimson-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">Payment Failed</h2>
              <p className="text-gray-400 mb-2">
                The simulated payment could not be processed.
              </p>
              <p className="text-gray-500 text-sm mb-8">
                This was a simulated transaction — no real charges were attempted.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={handleReset} className="btn-gradient px-8 py-3.5 rounded-full text-white font-semibold inline-flex items-center justify-center gap-2">
                  <RotateCcw className="h-4 w-4" />
                  Try Again
                </button>
                <Link to="/membership" className="px-8 py-3.5 rounded-full glass text-white font-semibold border border-gold-400/30 hover:border-gold-400 transition-all inline-flex items-center justify-center">
                  View Plans
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </div>
    );
  }

  // --- Cancelled screen ---

  if (status === 'cancelled') {
    return (
      <div>
        <PageHero
          badge="Simulation Mode"
          title={<>Payment <span className="text-gray-400">Cancelled</span></>}
          bgImage="https://images.pexels.com/photos/3761262/pexels-photo-3761262.jpeg?auto=compress&cs=tinysrgb&w=1920"
        />
        <section className="py-20 px-4">
          <ScrollReveal direction="scale">
            <div className="max-w-xl mx-auto glass-strong rounded-3xl p-10 text-center border border-gray-400/20">
              <div className="inline-flex p-5 rounded-full bg-gray-500/20 mb-6">
                <Clock className="h-16 w-16 text-gray-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">Payment Cancelled</h2>
              <p className="text-gray-400 mb-8">You cancelled the payment before it could be processed.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={handleReset} className="btn-gradient px-8 py-3.5 rounded-full text-white font-semibold inline-flex items-center justify-center gap-2">
                  <RotateCcw className="h-4 w-4" />
                  Try Again
                </button>
                <Link to="/" className="px-8 py-3.5 rounded-full glass text-white font-semibold border border-gold-400/30 hover:border-gold-400 transition-all inline-flex items-center justify-center">
                  Back to Home
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </div>
    );
  }

  // --- Processing overlay ---

  const processingOverlay = status === 'processing' && (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="glass-strong rounded-3xl p-10 max-w-sm w-full mx-4 text-center border border-gold-400/20">
        <div className="inline-flex p-5 rounded-full bg-gold-400/10 mb-6">
          <div className="w-10 h-10 border-3 border-gold-400/30 border-t-gold-400 rounded-full animate-spin" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Processing Payment</h3>
        <p className="text-gray-400 text-sm mb-6">
          Simulating payment gateway response. Please do not close this window.
        </p>
        <div className="glass rounded-xl p-3 mb-6">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-400">Amount</span>
            <span className="text-white font-semibold">₹{total.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Method</span>
            <span className="text-white font-semibold capitalize">{method}</span>
          </div>
        </div>
        <button
          onClick={handleCancel}
          className="px-6 py-2.5 rounded-full glass text-gray-300 text-sm font-medium border border-crimson-400/30 hover:border-crimson-400 hover:text-crimson-400 transition-all"
        >
          Cancel Payment
        </button>
      </div>
    </div>
  );

  // --- Main form ---

  const inputClass = (field: string) =>
    `w-full px-4 py-3 rounded-xl glass text-white placeholder-gray-500 focus:outline-none focus:border-gold-400 transition-all ${
      errors[field] ? 'border-crimson-400/50' : 'border-gold-400/10'
    }`;

  return (
    <div>
      {processingOverlay}
      <PageHero
        badge="Simulation Mode"
        title={<>Secure <span className="text-gradient-gold">Payment</span></>}
        subtitle="No real payment gateway is connected. This is a simulation for demonstration purposes."
        bgImage="https://images.pexels.com/photos/3761262/pexels-photo-3761262.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Simulation Mode banner */}
          <div className="mb-6 p-4 rounded-xl bg-gold-400/5 border border-gold-400/20 flex items-center gap-3">
            <Info className="h-5 w-5 text-gold-400 shrink-0" />
            <p className="text-gray-300 text-sm">
              <span className="text-gold-400 font-semibold">Simulation Mode:</span>{' '}
              No real payment gateway is integrated. All transactions are simulated and no actual charges will be made.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8">
            {/* Order summary */}
            <ScrollReveal direction="left" className="lg:col-span-2">
              <div className="glass rounded-3xl p-8 border border-gold-400/10 h-full">
                <h3 className="text-lg font-bold text-white mb-6">Order Summary</h3>

                <div className="space-y-3 mb-6">
                  {membershipPlans.map((p) => (
                    <button
                      key={p.name}
                      onClick={() => setPlan(p.name)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${
                        plan === p.name
                          ? 'glass-strong border-gold-400/50'
                          : 'glass border-gold-400/10 hover:border-gold-400/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${plan === p.name ? 'border-gold-400' : 'border-gray-600'}`}>
                          {plan === p.name && <div className="w-2.5 h-2.5 rounded-full bg-gold-400" />}
                        </div>
                        <span className="text-white font-medium text-sm">{p.name}</span>
                      </div>
                      <span className="text-gold-400 font-bold text-sm">₹{p.price}/mo</span>
                    </button>
                  ))}
                </div>

                <div className="space-y-2 pt-6 border-t border-gold-400/10">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Subtotal</span>
                    <span className="text-white">₹{selectedPlan.price.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">GST (18%)</span>
                    <span className="text-white">₹{tax.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gold-400/10">
                    <span className="text-white font-bold">Total</span>
                    <span className="text-gradient-gold font-bold text-xl">₹{total.toLocaleString()}</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 text-xs text-gray-400">
                  <Shield className="h-4 w-4 text-green-400" />
                  Simulated 256-bit SSL encrypted payment
                </div>
              </div>
            </ScrollReveal>

            {/* Payment form */}
            <ScrollReveal direction="right" className="lg:col-span-3">
              <div className="glass rounded-3xl p-8 border border-gold-400/10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl glass">
                    <CreditCard className="h-6 w-6 text-gold-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Payment Details</h3>
                </div>

                {/* Method tabs */}
                <div className="flex gap-2 mb-6">
                  <button
                    type="button"
                    onClick={() => { setMethod('card'); setErrors({}); }}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                      method === 'card'
                        ? 'glass-strong border border-gold-400/30 text-gold-400'
                        : 'glass text-gray-400 border border-gold-400/10'
                    }`}
                  >
                    <CreditCard className="h-4 w-4" /> Card
                  </button>
                  <button
                    type="button"
                    onClick={() => { setMethod('upi'); setErrors({}); }}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                      method === 'upi'
                        ? 'glass-strong border border-gold-400/30 text-gold-400'
                        : 'glass text-gray-400 border border-gold-400/10'
                    }`}
                  >
                    <Wallet className="h-4 w-4" /> UPI
                  </button>
                </div>

                {errors.form && (
                  <div className="mb-4 p-3 rounded-xl bg-crimson-400/10 border border-crimson-400/30 flex items-center gap-2 text-crimson-400 text-sm">
                    <AlertCircle className="h-4 w-4 shrink-0" /> {errors.form}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  {method === 'card' ? (
                    <>
                      <div>
                        <label className="block text-gray-300 text-sm font-medium mb-2">Card Number</label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => { setCardNumber(formatCard(e.target.value)); if (errors.cardNumber) setErrors({ ...errors, cardNumber: '' }); }}
                          placeholder="1234 5678 9012 3456"
                          className={`${inputClass('cardNumber')} font-mono`}
                        />
                        {errors.cardNumber && <p className="text-crimson-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.cardNumber}</p>}
                      </div>
                      <div>
                        <label className="block text-gray-300 text-sm font-medium mb-2">Cardholder Name</label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => { setName(e.target.value); if (errors.name) setErrors({ ...errors, name: '' }); }}
                          placeholder="Name on card"
                          className={inputClass('name')}
                        />
                        {errors.name && <p className="text-crimson-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.name}</p>}
                      </div>
                      <div className="grid grid-cols-2 gap-5">
                        <div>
                          <label className="block text-gray-300 text-sm font-medium mb-2">Expiry</label>
                          <input
                            type="text"
                            value={expiry}
                            onChange={(e) => { setExpiry(formatExpiry(e.target.value)); if (errors.expiry) setErrors({ ...errors, expiry: '' }); }}
                            placeholder="MM/YY"
                            className={`${inputClass('expiry')} font-mono`}
                          />
                          {errors.expiry && <p className="text-crimson-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.expiry}</p>}
                        </div>
                        <div>
                          <label className="block text-gray-300 text-sm font-medium mb-2">CVV</label>
                          <input
                            type="password"
                            value={cvv}
                            onChange={(e) => { setCvv(e.target.value.replace(/\D/g, '').slice(0, 3)); if (errors.cvv) setErrors({ ...errors, cvv: '' }); }}
                            placeholder="•••"
                            className={`${inputClass('cvv')} font-mono`}
                          />
                          {errors.cvv && <p className="text-crimson-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.cvv}</p>}
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label className="block text-gray-300 text-sm font-medium mb-2">UPI ID</label>
                        <input
                          type="text"
                          value={upiId}
                          onChange={(e) => { setUpiId(e.target.value); if (errors.upiId) setErrors({ ...errors, upiId: '' }); }}
                          placeholder="yourname@oksbi"
                          className={inputClass('upiId')}
                        />
                        {errors.upiId && <p className="text-crimson-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.upiId}</p>}
                      </div>
                      <div className="flex items-center gap-3 p-4 rounded-xl glass border border-gold-400/10">
                        <Wallet className="h-8 w-8 text-gold-400" />
                        <div>
                          <p className="text-white text-sm font-medium">Pay via UPI</p>
                          <p className="text-gray-400 text-xs">Enter your UPI ID to proceed. A simulated payment request will be generated.</p>
                        </div>
                      </div>
                    </>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'processing'}
                    className="btn-gradient w-full py-4 rounded-xl text-white font-semibold text-lg flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {status === 'processing' ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Lock className="h-5 w-5" />
                        Pay ₹{total.toLocaleString()}
                      </>
                    )}
                  </button>

                  <p className="text-center text-gray-500 text-xs">
                    Simulation Mode — no real payment will be processed.
                  </p>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}

function ReceiptRow({ label, value, mono, accent, badge }: {
  label: string; value: string; mono?: boolean; accent?: boolean; badge?: 'green';
}) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-gray-400 text-sm">{label}</span>
      {badge ? (
        <span className="px-2.5 py-0.5 rounded-full bg-green-500/20 text-green-400 text-xs font-semibold">{value}</span>
      ) : (
        <span className={`text-sm font-semibold ${mono ? 'font-mono text-xs' : ''} ${accent ? 'text-gold-400' : 'text-white'}`}>
          {value}
        </span>
      )}
    </div>
  );
}
