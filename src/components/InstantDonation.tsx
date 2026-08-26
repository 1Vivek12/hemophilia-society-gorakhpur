import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { 
  HeartHandshake, 
  Copy, 
  Check, 
  QrCode, 
  Building2, 
  ShieldCheck, 
  Sparkles, 
  Smartphone,
  ArrowRight
} from 'lucide-react';
import { DonationDetails } from '../types';

interface InstantDonationProps {
  donation: DonationDetails;
  onOpenModalWithAmount: (amount: number) => void;
}

export const InstantDonation: React.FC<InstantDonationProps> = ({
  donation,
  onOpenModalWithAmount,
}) => {
  const [selectedCost, setSelectedCost] = useState<number>(3000);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const upiString = `upi://pay?pa=${encodeURIComponent(donation.upiId)}&pn=${encodeURIComponent(
      donation.accountName
    )}&am=${selectedCost}&cu=INR&tn=${encodeURIComponent('Hemophilia Factor Support Gorakhpur')}`;

    QRCode.toDataURL(upiString, {
      width: 220,
      margin: 1,
      color: { dark: '#0f172a', light: '#ffffff' },
    })
      .then(setQrCodeUrl)
      .catch((err) => console.error(err));
  }, [donation, selectedCost]);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <section id="donate-section" className="py-16 bg-gradient-to-b from-slate-50 to-rose-50/50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-rose-600 bg-rose-100/70 px-3.5 py-1 rounded-full border border-rose-200">
            Transparent Direct Donations
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight mt-2">
            Give the Gift of Clotting Factor: Stop a Child's Pain
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            100% of your contribution directly purchases Anti-Hemophilic Factor (AHF) concentrates for underprivileged children in Eastern Uttar Pradesh.
          </p>
        </div>

        {/* 4 Cost Tiers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {donation.costTiers.map((tier) => {
            const isSelected = selectedCost === tier.cost;
            return (
              <div
                key={tier.id}
                onClick={() => setSelectedCost(tier.cost)}
                className={`cursor-pointer rounded-2xl p-5 border transition-all duration-200 flex flex-col justify-between relative bg-white ${
                  isSelected
                    ? 'border-rose-600 ring-2 ring-rose-600/20 shadow-lg scale-[1.02]'
                    : 'border-slate-200 hover:border-rose-300 hover:shadow-sm'
                }`}
              >
                {tier.recommended && (
                  <span className="absolute -top-3 right-4 bg-rose-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                    Most Urgent
                  </span>
                )}

                <div>
                  <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider block">
                    {tier.factorUnits}
                  </span>
                  <div className="flex items-baseline gap-1 my-1">
                    <span className="text-2xl font-black text-slate-900">
                      ₹{tier.cost.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-800 text-sm">{tier.title}</h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">{tier.impact}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-rose-600 flex items-center gap-1">
                    {isSelected ? '✓ Selected' : 'Select'}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenModalWithAmount(tier.cost);
                    }}
                    className="text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white px-2.5 py-1 rounded-lg transition-colors"
                  >
                    Donate This
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dual Column: Live Dynamic UPI QR + Direct Bank Transfer Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Dynamic UPI QR Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 shadow-md border border-slate-200 flex flex-col items-center justify-between text-center">
            <div className="w-full">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50 text-rose-700 rounded-full text-xs font-bold mb-3">
                <QrCode className="w-4 h-4" />
                <span>Instant UPI Scanner (Any App)</span>
              </div>
              <h3 className="text-lg font-black text-slate-900">
                Scan to Donate ₹{selectedCost.toLocaleString('en-IN')}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Funds reach directly to Hemophilia Society Gorakhpur Chapter's verified NGO Account.
              </p>
            </div>

            <div className="my-5 p-3 bg-slate-50 rounded-2xl border border-slate-200/80 inline-block shadow-inner">
              {qrCodeUrl ? (
                <img
                  src={qrCodeUrl}
                  alt="UPI QR Code"
                  className="w-44 h-44 sm:w-48 sm:h-48 rounded-xl object-contain mx-auto"
                />
              ) : (
                <div className="w-48 h-48 flex items-center justify-center text-xs text-slate-400">
                  Generating QR...
                </div>
              )}
              <span className="text-[11px] font-bold text-slate-700 block mt-2">
                UPI ID: {donation.upiId}
              </span>
            </div>

            <div className="w-full space-y-2">
              <button
                type="button"
                onClick={() => onOpenModalWithAmount(selectedCost)}
                className="w-full py-3 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Open Full Gateway & Request 80G Receipt</span>
              </button>

              <p className="text-[11px] text-slate-400">
                Supports GPay, PhonePe, Paytm, BHIM, Amazon Pay & All Indian UPI Apps
              </p>
            </div>
          </div>

          {/* Right: Direct Bank Account Details Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 shadow-md border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 bg-rose-100 rounded-xl text-rose-700">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">
                      Direct Bank Transfer (NEFT / RTGS / IMPS)
                    </h3>
                    <p className="text-xs text-slate-500">Official Non-Profit Banking Credentials</p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-1 text-emerald-600 text-xs font-bold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                  <ShieldCheck className="w-4 h-4" />
                  <span>80G Eligible</span>
                </div>
              </div>

              {/* Grid of Bank Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-5">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  <span className="text-[11px] font-semibold text-slate-400 block">Account Name</span>
                  <p className="font-bold text-slate-900 text-xs sm:text-sm mt-0.5 leading-snug">
                    {donation.accountName}
                  </p>
                  <button
                    onClick={() => copyToClipboard(donation.accountName, 'accName')}
                    className="mt-2 text-[11px] font-semibold text-rose-600 hover:text-rose-800 flex items-center gap-1"
                  >
                    {copiedKey === 'accName' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedKey === 'accName' ? 'Copied' : 'Copy Name'}</span>
                  </button>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  <span className="text-[11px] font-semibold text-slate-400 block">Account Number</span>
                  <p className="font-mono font-black text-slate-900 text-sm sm:text-base mt-0.5">
                    {donation.accountNumber}
                  </p>
                  <button
                    onClick={() => copyToClipboard(donation.accountNumber, 'accNum')}
                    className="mt-2 text-[11px] font-semibold text-rose-600 hover:text-rose-800 flex items-center gap-1"
                  >
                    {copiedKey === 'accNum' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedKey === 'accNum' ? 'Copied' : 'Copy Number'}</span>
                  </button>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  <span className="text-[11px] font-semibold text-slate-400 block">IFSC Code</span>
                  <p className="font-mono font-black text-rose-700 text-sm mt-0.5">
                    {donation.ifscCode}
                  </p>
                  <button
                    onClick={() => copyToClipboard(donation.ifscCode, 'ifsc')}
                    className="mt-2 text-[11px] font-semibold text-rose-600 hover:text-rose-800 flex items-center gap-1"
                  >
                    {copiedKey === 'ifsc' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedKey === 'ifsc' ? 'Copied' : 'Copy IFSC'}</span>
                  </button>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  <span className="text-[11px] font-semibold text-slate-400 block">Bank & Branch</span>
                  <p className="font-bold text-slate-800 text-xs mt-0.5">
                    {donation.bankName}, {donation.branchName}
                  </p>
                  <span className="text-[10px] text-slate-400 mt-2 block">Account Type: Current NGO Account</span>
                </div>
              </div>

              {/* Tax exemption banner */}
              <div className="mt-4 p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-950 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Tax Exemption under Sec 80G:</span>
                  <p className="text-[11px] text-emerald-800 mt-0.5 leading-normal">
                    {donation.taxBenefitNotice}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <span className="text-slate-500">Already completed a transfer?</span>
              <button
                onClick={() => onOpenModalWithAmount(selectedCost)}
                className="font-bold text-rose-700 hover:text-rose-900 flex items-center gap-1"
              >
                <span>Submit Transaction Details for 80G e-Receipt</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
