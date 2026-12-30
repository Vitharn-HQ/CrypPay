import React, { useState } from 'react';
import { CreditCard, Shield, Zap, Globe, ArrowRight, CheckCircle, Smartphone, Lock, Wallet } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [step, setStep] = useState(1);
  const [processing, setProcessing] = useState(false);

  const startPayment = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setStep(3);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#f4f7ff] text-slate-700 p-4 sm:p-8 font-sans flex flex-col sm:flex-row gap-8 items-center justify-center">
      <header className="flex flex-wrap gap-3 justify-between items-center max-w-6xl mx-auto w-full sm:absolute sm:top-8 sm:left-8 sm:right-8 sm:w-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
            <CreditCard className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 uppercase tracking-tight">Cryp<span className="text-indigo-600">Pay</span></h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Fast-Track Settlements</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <Globe size={16} /> Global Network
          </div>
        </div>
      </header>

      <main className="max-w-lg w-full">
        <AnimatePresence mode='wait'>
          {step === 1 && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-white p-5 sm:p-10 rounded-[48px] shadow-2xl shadow-indigo-900/5 border border-slate-100">
              <h2 className="text-2xl font-black text-slate-900 mb-8 tracking-tight">Checkout</h2>
              <div className="space-y-6">
                <div className="flex flex-wrap gap-3 justify-between items-center p-4 sm:p-6 bg-slate-50 rounded-3xl border border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600">
                      <Smartphone size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">Vitarn Pro Subscription</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Digital License</p>
                    </div>
                  </div>
                  <span className="text-lg font-black text-slate-900">$49.00</span>
                </div>

                <div className="pt-4 space-y-4">
                  <button 
                    onClick={() => setStep(2)}
                    className="w-full py-5 bg-slate-900 text-white rounded-3xl font-bold text-sm flex items-center justify-center gap-3 hover:bg-indigo-600 transition shadow-xl"
                  >
                    PAY WITH CRYPTO <ArrowRight size={18} />
                  </button>
                  <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                    <Shield size={12} className="text-indigo-400" /> Secure Encryption
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-10 rounded-[48px] shadow-2xl border border-indigo-100">
              <h2 className="text-2xl font-black text-slate-900 mb-8 tracking-tight text-center">Select Asset</h2>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {['USDT', 'USDC', 'ETH', 'BTC'].map(asset => (
                  <button key={asset} className="p-6 bg-slate-50 border border-slate-100 rounded-3xl hover:border-indigo-500 transition-all flex flex-col items-center gap-2 group">
                    <Wallet className="text-slate-300 group-hover:text-indigo-600" size={24} />
                    <span className="text-xs font-bold text-slate-900">{asset}</span>
                  </button>
                ))}
              </div>
              <button 
                onClick={startPayment}
                disabled={processing}
                className="w-full py-5 bg-indigo-600 text-white rounded-3xl font-bold text-sm flex items-center justify-center gap-3 shadow-xl shadow-indigo-600/20"
              >
                {processing ? <Zap className="animate-spin" size={18} /> : "CONFIRM SETTLEMENT"}
              </button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-2xl shadow-emerald-500/30 mb-8">
                <CheckCircle size={48} />
              </div>
              <h2 className="text-3xl font-black text-slate-900 mb-2">Payment Verified</h2>
              <p className="text-sm text-slate-400 font-medium mb-10">Transaction has been confirmed on the mainnet.</p>
              
              <div className="w-full bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm text-left font-mono text-[10px]">
                <div className="flex justify-between mb-2">
                  <span className="text-slate-400">HASH</span>
                  <span className="text-slate-900 truncate ml-8">0x74a92c...8f2d</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">SPEED</span>
                  <span className="text-emerald-600">320ms</span>
                </div>
              </div>

              <button 
                onClick={() => setStep(1)}
                className="mt-8 text-xs font-bold text-indigo-600 uppercase tracking-widest hover:underline"
              >
                BACK TO STORE
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="absolute bottom-8 text-[8px] font-bold text-slate-300 uppercase tracking-[0.4em]">
        CrypPay Core • Instant Settlement Protocol • 2026
      </footer>
    </div>
  );
}

export default App;
