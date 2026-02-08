import React, { useState, useEffect, FormEvent } from 'react';
import { Sun, Moon, QrCode, ShieldCheck, History } from 'lucide-react';

// --- TYPES & INTERFACES ---

interface UserProfile {
  name: string;
  role: 'Admin' | 'Member' | 'Auditor' | 'Head';
  id: string;
  avatar: string;
}

interface Bubble {
  id: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
}

interface MissionLog {
  mission: string;
  date: string;
  status: 'Verified' | 'Late' | 'Pending';
}

interface ThemeProps {
  isDark: boolean;
}

// --- SHARED UI COMPONENTS ---

const GlassBackground: React.FC<ThemeProps> = ({ isDark }) => {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);

  useEffect(() => {
    const newBubbles: Bubble[] = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 10 + 5,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 10,
      opacity: Math.random() * 0.5 + 0.1,
    }));
    setBubbles(newBubbles);
  }, []);

  return (
    <div
      className={`fixed inset-0 overflow-hidden pointer-events-none -z-10 transition-colors duration-1000 ${
        isDark
          ? 'bg-gradient-to-b from-[#051923] via-[#001219] to-[#00080a]'
          : 'bg-gradient-to-b from-[#e0f2f1] via-[#b2dfdb] to-[#80cbc4]'
      }`}
    >
      <div
        className={`absolute inset-0 opacity-20 mix-blend-screen transition-opacity duration-1000 ${
          isDark ? 'block' : 'hidden'
        }`}
      >
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[200%] h-[150%] bg-[conic-gradient(from_180deg_at_50%_0%,transparent_45%,rgba(6,182,212,0.3)_50%,transparent_55%)] animate-[spin_60s_linear_infinite]" />
      </div>

      <div
        className={`absolute top-[20%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] animate-pulse transition-colors duration-1000 ${
          isDark ? 'bg-cyan-900/30' : 'bg-cyan-200/50'
        }`}
        style={{ animationDuration: '8s' }}
      />
      <div
        className={`absolute bottom-[10%] right-[-10%] w-[60%] h-[60%] rounded-full blur-[120px] animate-pulse transition-colors duration-1000 ${
          isDark ? 'bg-blue-900/20' : 'bg-blue-200/40'
        }`}
        style={{ animationDuration: '12s', animationDelay: '2s' }}
      />

      <div className="absolute inset-0">
        {bubbles.map((bubble) => (
          <div
            key={bubble.id}
            className={`absolute bottom-[-20px] rounded-full border backdrop-blur-[1px] animate-float-up ${
              isDark
                ? 'border-white/30 bg-white/10'
                : 'border-cyan-600/20 bg-white/40 shadow-sm'
            }`}
            style={{
              left: `${bubble.left}%`,
              width: `${bubble.size}px`,
              height: `${bubble.size}px`,
              opacity: bubble.opacity,
              animationDelay: `${bubble.delay}s`,
              animationDuration: `${bubble.duration}s`,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes float-up {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: inherit; }
          50% { transform: translateY(-50vh) translateX(20px); }
          100% { transform: translateY(-110vh) translateX(-20px); opacity: 0; }
        }
        .animate-float-up { animation-name: float-up; animation-iteration-count: infinite; animation-timing-function: linear; }
        @keyframes spin { from { transform: translateX(-50%) rotate(0deg); } to { transform: translateX(-50%) rotate(360deg); } }
      `}</style>
    </div>
  );
};

interface ButtonProps extends ThemeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  icon?: React.ElementType;
  onClick?: () => void;
  className?: string;
}

const SkyBlueButton: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  icon: Icon,
  onClick,
  className = '',
  isDark,
}) => {
  const baseStyles =
    'relative flex items-center justify-center gap-2 px-6 py-3 rounded-[23px] font-semibold transition-all duration-300 active:scale-95 hover:scale-[1.02] shadow-lg overflow-hidden group z-10';
  const variants = {
    primary:
      'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-cyan-500/20',
    secondary: isDark
      ? 'bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20'
      : 'bg-white/60 backdrop-blur-md text-slate-900 border border-slate-200 hover:bg-slate-100',
  };
  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {Icon && <Icon size={18} />}
      {children}
      <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </button>
  );
};

const GlowingCard: React.FC<
  ThemeProps & { children: React.ReactNode; className?: string }
> = ({ children, className = '', isDark }) => (
  <div
    className={`rounded-[32px] p-6 transition-all duration-500 z-10 ${
      isDark
        ? 'bg-white/[0.05] backdrop-blur-2xl border border-white/10 hover:shadow-[0_0_40px_-10px_rgba(6,182,212,0.3)]'
        : 'bg-white/70 backdrop-blur-xl border border-white shadow-sm hover:shadow-lg'
    } ${className}`}
  >
    {children}
  </div>
);

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState<boolean>(false);
  const [isDark, setIsDark] = useState<boolean>(true);

  const toggleTheme = () => setIsDark(!isDark);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setUser({
      name: 'Juan Dela Cruz',
      role: 'Admin',
      id: 'MEM-2026-001',
      avatar: 'https://i.pravatar.cc/150?u=juan',
    });
    setIsLoginOpen(false);
  };

  const missionLogs: MissionLog[] = [
    { mission: 'Coastal Cleanup', date: 'Feb 05', status: 'Verified' },
    { mission: 'Mangrove Planting', date: 'Jan 28', status: 'Verified' },
    { mission: 'Coral Reef Monitoring', date: 'Jan 15', status: 'Late' },
  ];

  if (!user) {
    return (
      <div
        className={`min-h-screen relative transition-colors duration-500 ${
          isDark ? 'text-white' : 'text-slate-900'
        }`}
      >
        <GlassBackground isDark={isDark} />
        <nav
          className={`fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-xl border-b transition-all ${
            isDark
              ? 'bg-[#030213]/40 border-white/5'
              : 'bg-white/40 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2 font-black text-xl tracking-tighter">
            DYESABEL PHILIPPINES
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl transition-transform active:scale-90"
            >
              {isDark ? (
                <Sun className="text-cyan-400" />
              ) : (
                <Moon className="text-slate-600" />
              )}
            </button>
            <SkyBlueButton onClick={() => setIsLoginOpen(true)} isDark={isDark}>
              Sign In
            </SkyBlueButton>
          </div>
        </nav>

        <section className="pt-48 pb-20 px-6 text-center">
          <h1 className="text-7xl md:text-9xl font-black mb-8 tracking-tighter leading-none">
            Deep Ocean <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
              Preservation
            </span>
          </h1>
          <p className="text-xl max-w-2xl mx-auto mb-12 font-medium opacity-80">
            Digitalizing marine conservation and advocacy for Dyesabel
            Philippines.
          </p>
          <div className="flex justify-center gap-6">
            <SkyBlueButton isDark={isDark} className="px-10">
              Join Mission
            </SkyBlueButton>
            <SkyBlueButton
              variant="secondary"
              isDark={isDark}
              className="px-10"
            >
              Explore
            </SkyBlueButton>
          </div>
        </section>

        {isLoginOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#00080a]/80 backdrop-blur-md">
            <GlowingCard
              isDark={isDark}
              className="w-full max-w-md animate-in zoom-in duration-300"
            >
              <h2 className="text-3xl font-black mb-6 text-center tracking-tight text-white">
                Member Portal
              </h2>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest opacity-50 ml-2 text-white">
                    Member ID
                  </label>
                  <input
                    className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-cyan-500 outline-none transition-all text-white"
                    placeholder="Enter ID"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest opacity-50 ml-2 text-white">
                    Access Key
                  </label>
                  <input
                    className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-cyan-500 outline-none transition-all text-white"
                    type="password"
                    placeholder="••••••••"
                    required
                  />
                </div>
                <SkyBlueButton className="w-full py-4 text-lg" isDark={isDark}>
                  Enter Dashboard
                </SkyBlueButton>
                <button
                  type="button"
                  onClick={() => setIsLoginOpen(false)}
                  className="w-full opacity-40 text-sm font-bold hover:opacity-100 transition-opacity text-white"
                >
                  Return Home
                </button>
              </form>
            </GlowingCard>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen relative transition-colors duration-500 ${
        isDark ? 'text-white' : 'text-slate-900'
      }`}
    >
      <GlassBackground isDark={isDark} />
      <header
        className={`sticky top-0 z-40 p-6 flex justify-between items-center border-b backdrop-blur-xl transition-all ${
          isDark
            ? 'bg-[#00080a]/40 border-white/5'
            : 'bg-white/40 border-slate-200'
        }`}
      >
        <h2 className="font-black text-2xl tracking-tighter">DYESABEL</h2>
        <div className="flex items-center gap-4">
          <button onClick={toggleTheme} className="p-2 rounded-xl">
            {isDark ? <Sun className="text-cyan-400" /> : <Moon />}
          </button>
          <div className="text-right hidden sm:block">
            <p className="font-black text-sm leading-none">{user.name}</p>
            <p className="text-[10px] font-bold text-cyan-500 uppercase tracking-widest mt-1">
              {user.role}
            </p>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500 blur-md opacity-30 animate-pulse rounded-full" />
            <img
              src={user.avatar}
              className="relative w-10 h-10 rounded-xl border border-white/20"
              alt="Profile"
            />
          </div>
        </div>
      </header>
      <main className="p-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <GlowingCard
              isDark={isDark}
              className="text-center flex flex-col items-center"
            >
              <h3 className="text-xs font-black uppercase tracking-[0.3em] opacity-40 mb-6">
                Credential QR
              </h3>
              <div className="bg-white p-4 rounded-[24px] w-fit shadow-inner">
                <QrCode
                  size={140}
                  className="text-[#00080a]"
                  strokeWidth={1.5}
                />
              </div>
              <p className="font-mono text-sm tracking-wider bg-white/5 py-2 rounded-xl inline-block px-4 mt-6">
                {user.id}
              </p>
            </GlowingCard>
          </div>
          <div className="md:col-span-2 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <GlowingCard isDark={isDark}>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-2 text-cyan-500">
                  Ocean Credits
                </p>
                <p className="text-4xl font-black">
                  1,240{' '}
                  <span className="text-sm opacity-40 font-normal">pts</span>
                </p>
              </GlowingCard>
              <GlowingCard isDark={isDark}>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-2 text-cyan-500">
                  Mission Status
                </p>
                <p className="text-4xl font-black text-emerald-400 flex items-center gap-2">
                  ACTIVE <ShieldCheck size={24} />
                </p>
              </GlowingCard>
            </div>
            <GlowingCard isDark={isDark} className="!p-0 overflow-hidden">
              <div className="p-6 border-b border-white/5 flex justify-between items-center">
                <h3 className="font-black text-lg">Mission Logs</h3>
                <History size={18} className="opacity-40" />
              </div>
              <div className="divide-y divide-white/5">
                {missionLogs.map((log, i) => (
                  <div
                    key={i}
                    className="p-6 flex justify-between items-center hover:bg-white/[0.02] transition-colors"
                  >
                    <div>
                      <p className="font-bold">{log.mission}</p>
                      <p className="text-xs opacity-40">{log.date}, 2026</p>
                    </div>
                    <span
                      className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${
                        log.status === 'Verified'
                          ? 'border-emerald-500/50 text-emerald-400 bg-emerald-500/10'
                          : log.status === 'Late'
                          ? 'border-amber-500/50 text-amber-400 bg-amber-500/10'
                          : 'border-slate-500/50 text-slate-400 bg-slate-500/10'
                      }`}
                    >
                      {log.status}
                    </span>
                  </div>
                ))}
              </div>
            </GlowingCard>
          </div>
        </div>
      </main>
    </div>
  );
}
