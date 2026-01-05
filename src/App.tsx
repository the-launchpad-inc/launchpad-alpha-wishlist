import React, { useState } from 'react';
import { supabase } from './supabaseClient'; // Import from config
import {
  Rocket,
  ShieldCheck,
  Users,
  BarChart3,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

const COLORS = {
  bg: 'bg-slate-950',
  card: 'bg-slate-900/50',
  border: 'border-slate-800',
  accent: 'text-indigo-400',
  accentBg: 'bg-indigo-500',
  textMuted: 'text-slate-400',
};

const App = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setError('');

    try {
      const { error: supabaseError } = await supabase
        .from('wishlist')
        .insert([{ email: email.toLowerCase().trim() }])
        .select();

      if (supabaseError) {
        if (supabaseError.code === '23505') {
          setError('This email is already on the waitlist!');
        } else {
          setError('Something went wrong. Please try again.');
          console.error('Supabase error:', supabaseError);
        }
        setIsSubmitting(false);
        return;
      }

      setIsSubmitted(true);
    } catch (err) {
      setError('Network error. Please check your connection.');
      console.error('Error:', err);
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`min-h-screen ${COLORS.bg} font-sans text-slate-200 selection:bg-indigo-500/30 overflow-x-hidden`}
    >
      {/* Navbar */}
      <nav
        className={`fixed top-0 w-full z-50 border-b ${COLORS.border} bg-slate-950/80 backdrop-blur-md`}
      >
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-center h-16 items-center'>
            <div className='flex items-center gap-2'>
              <div
                className={`p-2 rounded-lg bg-indigo-400/20`}
              >
                <Rocket className={COLORS.accent} size={24} />
              </div>
              <span className='text-xl font-bold tracking-tight text-white'>
                LAUNCHPAD<span className={COLORS.accent}>ALPHA</span>
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className='pt-32 pb-20 px-4'>
        <div className='max-w-5xl mx-auto text-center'>

          <h1 className='text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight tracking-tight'>
            Bridging the gap between <br />
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400'>
              Creation & Adoption.
            </span>
          </h1>

          <p className='text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed'>
            The research-driven ecosystem for launching experiments and prototypes. We are
            currently in private development. Join the waitlist to get early
            access to the Alpha stream.
          </p>

          {/* Wishlist Form */}
          <div className='max-w-md mx-auto mb-16'>
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className='relative group'>
                <div
                  className={`relative flex items-center p-1.5 rounded-2xl border ${COLORS.border} bg-slate-900 shadow-2xl`}
                >
                  <input
                    type='email'
                    required
                    placeholder='Enter your explorer email...'
                    className='flex-1 bg-transparent px-4 py-3 text-white focus:outline-none placeholder:text-slate-600'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isSubmitting}
                  />
                  <button
                    type='submit'
                    disabled={isSubmitting}
                    className={`px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white font-bold rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20`}
                  >
                    {isSubmitting ? 'Syncing...' : 'Join Wishlist'}
                    {!isSubmitting && <Send size={18} />}
                  </button>
                </div>

                {error && (
                  <div className='mt-4 p-3 rounded-lg border border-red-500/30 bg-red-500/10 flex items-center gap-2 text-red-400 text-sm'>
                    <AlertCircle size={16} />
                    <span>{error}</span>
                  </div>
                )}

                <p className='mt-4 text-[10px] text-slate-500 uppercase tracking-widest font-medium'>
                  Secure transmission • No spam • Alpha access only
                </p>
              </form>
            ) : (
              <div className='p-8 rounded-3xl border border-emerald-500/30 bg-emerald-500/5 animate-in zoom-in-95 duration-500'>
                <div className='flex justify-center mb-4'>
                  <div className='p-3 bg-emerald-500/20 rounded-full text-emerald-400'>
                    <CheckCircle2 size={32} />
                  </div>
                </div>
                <h3 className='text-xl font-bold text-white mb-2'>
                  You're on the list!
                </h3>
                <p className='text-slate-400 text-sm'>
                  We've logged your credentials. A transmission will be sent to{' '}
                  <span className='text-emerald-400 font-mono'>{email}</span>{' '}
                  once the next alpha slot opens.
                </p>
              </div>
            )}
          </div>

          {/* Features */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 opacity-80'>
            {[
              {
                icon: <ShieldCheck />,
                title: 'Secure Testing',
                desc: 'Our token-gated system ensures high-quality feedback loops.',
              },
              {
                icon: <Users />,
                title: 'Targeted Audience',
                desc: 'Find users specifically interested in your niche and technology.',
              },
              {
                icon: <BarChart3 />,
                title: 'Live Analytics',
                desc: 'Track adoption rates and user behavior in real-time.',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className={`p-8 rounded-2xl border ${COLORS.border} ${COLORS.card} text-left transition-all hover:bg-slate-900/80`}
              >
                <div className='mb-4 text-indigo-400'>{feature.icon}</div>
                <h3 className='text-lg font-bold text-white mb-2'>
                  {feature.title}
                </h3>
                <p className='text-slate-400 text-sm leading-relaxed'>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        className={`border-t ${COLORS.border} py-12 px-4 bg-slate-950 mt-20`}
      >
        <div className='max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8'>
          <div className='flex items-center gap-2 opacity-30'>
            <Rocket size={18} />
            <span className='font-bold tracking-tight'>LAUNCHPAD ALPHA</span>
          </div>
          <div className='flex gap-8 text-sm text-slate-500'>
            <span className='hover:text-white transition-colors cursor-default'>
              Privacy
            </span>
            <span className='hover:text-white transition-colors cursor-default'>
              Terms
            </span>
            <span className='hover:text-white transition-colors cursor-default'>
              Whitepaper
            </span>
          </div>
          <p className='text-xs text-slate-600'>
            © 2025 Experimental Research Division.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
