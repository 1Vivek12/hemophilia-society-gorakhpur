import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { 
  X, 
  Copy, 
  Check, 
  HeartHandshake, 
  ShieldCheck, 
  QrCode, 
  Building2, 
  Send, 
  Sparkles,
  Smartphone,
  Info
} from 'lucide-react';
import { DonationDetails } from '../types';
import { api } from '../services/api';

interface UpiQrModalProps {
  isOpen: boolean;
  onClose: () => void;
  donationDetails: DonationDetails;
  initialAmount?: number;
}

export const UpiQrModal: React.FC<UpiQrModalProps> = ({ 
  isOpen, 
  onClose, 
  donationDetails, 
  initialAmount = 3000 
}) => {
  const [selectedAmount, setSelectedAmount] = useState<number>(initialAmount);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  
  // Tax Receipt Pledge Form State
  const [donorName, setDonorName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [panNumber, setPanNumber] = useState('');
  const [transactionRef, setTransactionRef] = useState('');
  const [wants80G, setWants80G] = useState(true);
  const [address, setAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const effectiveAmount = customAmount ? parseFloat(customAmount) || 0 : selectedAmount;

  // Generate UPI QR Code
  useEffect(() => {
    if (!isOpen) return;

    const upiString = `upi://pay?pa=${encodeURIComponent(donationDetails.upiId)}&pn=${encodeURIComponent(
      donationDetails.accountName
    )}&am=${effectiveAmount > 0 ? effectiveAmount : ''}&cu=INR&tn=${encodeURIComponent(
      'Hemophilia Factor Donation'
    )}`;

    QRCode.toDataURL(upiString, {
      width: 260,
      margin: 2,
      color: {
        dark: '#1e293b',
        light: '#ffffff',
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch((err) => console.error('Error generating QR code:', err));
  }, [isOpen, donationDetails, effectiveAmount]);

  if (!isOpen) return null;

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleSubmitPledge = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName.trim() || !phone.trim()) return;

    setIsSubmitting(true);
    try {
      await api.submitPledge({
        donorName,
        phone,
        email,
        amount: effectiveAmount,
        paymentMode: 'UPI',
        transactionRef: transactionRef || 'Pending Ref',
        panNumber: panNumber || undefined,
        wants80GReceipt: wants80G,
        address: address || undefined,
      });
      setSubmittedSuccess(true);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const presetAmounts = [500, 1500, 3000, 7500, 15000];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-100 overflow-hidden relative my-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-rose-700 via-red-600 to-rose-800 text-white p-5 sm:p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/15 rounded-2xl backdrop-blur-xs">
              <HeartHandshake className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="text-xs bg-white/20 text-rose-100 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                Direct NGO Bank & UPI Gateway
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
                Sponsor Factor Concentrates
              </h2>
              <p className="text-xs text-rose-100 mt-0.5">
                Hemophilia Society Gorakhpur Chapter • 50% Tax Exemption under Sec 80G
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {!submittedSuccess ? (
            <>
              {/* Amount Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Select Factor Contribution (INR)
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {presetAmounts.map((amt) => {
                    const isSelected = effectiveAmount === amt && !customAmount;
                    return (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => handleAmountSelect(amt)}
                        className={`py-2.5 px-2 rounded-xl text-xs font-bold transition-all border ${
                          isSelected
                            ? 'bg-rose-600 text-white border-rose-600 shadow-md shadow-rose-600/25 scale-[1.02]'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        ₹{amt.toLocaleString('en-IN')}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-2.5 flex items-center gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-2.5 text-slate-400 font-bold text-sm">₹</span>
                    <input
                      type="number"
                      placeholder="Enter custom amount..."
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                      }}
                      className="w-full pl-8 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-rose-500 focus:border-rose-500 font-semibold text-slate-800"
                    />
                  </div>
                </div>
              </div>

              {/* UPI QR Code Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50/80 p-4 sm:p-5 rounded-2xl border border-slate-200">
                {/* Left: Dynamic QR Code */}
                <div className="flex flex-col items-center justify-center text-center p-3 bg-white rounded-xl shadow-xs border border-slate-100">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-2">
                    <QrCode className="w-4 h-4 text-rose-600" />
                    <span>Scan with Any UPI App</span>
                  </div>

                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt="UPI QR Code"
                      className="w-48 h-48 sm:w-52 sm:h-52 rounded-lg border border-slate-200 shadow-inner"
                    />
                  ) : (
                    <div className="w-48 h-48 bg-slate-100 rounded-lg animate-pulse flex items-center justify-center text-xs text-slate-400">
                      Generating QR...
                    </div>
                  )}

                  <div className="mt-2 text-center">
                    <p className="text-xs font-bold text-rose-700">
                      ₹{effectiveAmount.toLocaleString('en-IN')}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      GooglePay • PhonePe • Paytm • BHIM • SBI Yono
                    </p>
                  </div>

                  {/* Copy UPI ID */}
                  <div className="mt-3 w-full flex items-center justify-between bg-slate-100 px-2.5 py-1.5 rounded-lg text-xs">
                    <div className="flex items-center gap-1 overflow-hidden">
                      <Smartphone className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span className="font-mono font-bold text-slate-800 truncate">{donationDetails.upiId}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(donationDetails.upiId, 'upi')}
                      className="text-rose-600 hover:text-rose-800 font-semibold shrink-0 ml-2 flex items-center gap-0.5 text-[11px]"
                    >
                      {copiedField === 'upi' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedField === 'upi' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                {/* Right: Direct Bank Transfer Details */}
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-900 font-bold border-b border-slate-200 pb-2">
                    <Building2 className="w-4 h-4 text-rose-600" />
                    <span>Direct Bank Account Transfer (NEFT/RTGS/IMPS)</span>
                  </div>

                  <div className="space-y-2">
                    <div className="bg-white p-2.5 rounded-xl border border-slate-200 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-semibold">Account Name</span>
                        <span className="font-bold text-slate-800">{donationDetails.accountName}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(donationDetails.accountName, 'accName')}
                        className="text-slate-400 hover:text-slate-700 p-1"
                      >
                        {copiedField === 'accName' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <div className="bg-white p-2.5 rounded-xl border border-slate-200 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-semibold">Account Number</span>
                        <span className="font-mono font-extrabold text-slate-900 text-sm tracking-wider">{donationDetails.accountNumber}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(donationDetails.accountNumber, 'accNum')}
                        className="text-slate-400 hover:text-slate-700 p-1"
                      >
                        {copiedField === 'accNum' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <div className="bg-white p-2.5 rounded-xl border border-slate-200 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-semibold">IFSC Code</span>
                        <span className="font-mono font-bold text-rose-700">{donationDetails.ifscCode}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(donationDetails.ifscCode, 'ifsc')}
                        className="text-slate-400 hover:text-slate-700 p-1"
                      >
                        {copiedField === 'ifsc' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                      <span className="text-[10px] text-slate-400 block font-semibold">Bank & Branch</span>
                      <span className="font-semibold text-slate-700">{donationDetails.bankName}, {donationDetails.branchName}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 80G Tax Exemption Notice */}
              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-900">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Income Tax 80G Benefit:</span>
                  <p className="text-[11px] text-emerald-800 mt-0.5 leading-normal">
                    {donationDetails.taxBenefitNotice}
                  </p>
                </div>
              </div>

              {/* 80G Receipt Request / Transfer Confirmation Form */}
              <form onSubmit={handleSubmitPledge} className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-rose-600" />
                    Claim 80G Tax Exemption Receipt / Notify NGO
                  </h4>
                  <label className="flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={wants80G}
                      onChange={(e) => setWants80G(e.target.checked)}
                      className="rounded text-rose-600 focus:ring-rose-500"
                    />
                    <span>Need 80G Receipt</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Donor Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar Verma"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">WhatsApp / Mobile *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98390 12345"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Email (for e-Receipt)</label>
                    <input
                      type="email"
                      placeholder="donor@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">UPI Ref / UTR No. (Optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. 423891002931"
                      value={transactionRef}
                      onChange={(e) => setTransactionRef(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                    />
                  </div>
                </div>

                {wants80G && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">PAN Number (Required for 80G)</label>
                      <input
                        type="text"
                        placeholder="e.g. ABCDE1234F"
                        value={panNumber}
                        onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden uppercase font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Address (for Tax Record)</label>
                      <input
                        type="text"
                        placeholder="City, State"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Sending Confirmation...' : 'I Have Transferred - Notify Society & Request 80G Receipt'}</span>
                </button>
              </form>
            </>
          ) : (
            /* Thank you screen */
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <Check className="w-8 h-8 stroke-[3]" />
              </div>
              <h3 className="text-xl font-black text-slate-900">
                Thank You for Empowering a Hemophilia Warrior!
              </h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                We have received your donation pledge notification of <strong>₹{effectiveAmount.toLocaleString('en-IN')}</strong>. Smt. Anju Verma and our administrative team will verify the transfer and WhatsApp/Email your official 80G tax exemption receipt.
              </p>
              <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-xs text-rose-800 max-w-sm mx-auto">
                <p className="font-bold">Hemophilia Society Gorakhpur Chapter</p>
                <p className="text-[11px] mt-0.5">Emergency Factor Helpline: +91 94152 11456</p>
              </div>
              <button
                onClick={onClose}
                className="mt-4 bg-rose-600 text-white font-bold text-xs py-2.5 px-6 rounded-xl shadow-md hover:bg-rose-700 transition-colors"
              >
                Close & Return to Website
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
