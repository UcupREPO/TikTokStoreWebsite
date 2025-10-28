import profileImage from 'figma:asset/6f9f0d4ed58d17aeeed640469411ef99dd6fba04.png';
import { Button } from './ui/button';
import { MessageCircle, DollarSign, Smartphone, MessageSquare } from 'lucide-react';

interface HomePageProps {
  onWhatsAppClick: () => void;
}

export function HomePage({ onWhatsAppClick }: HomePageProps) {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 pb-16 relative overflow-hidden">
      {/* Dark Grid Pattern */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }}></div>
      
      {/* Fire Glow from Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-orange-500/20 via-red-500/10 to-transparent blur-3xl"></div>
      
      {/* Subtle Vignette */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/50"></div>
      
      {/* Floating Orbs */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl float-orb" style={{ animationDelay: '0s' }}></div>
      <div className="absolute top-40 right-20 w-24 h-24 bg-red-500/10 rounded-full blur-3xl float-orb" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-32 left-1/4 w-28 h-28 bg-yellow-500/10 rounded-full blur-3xl float-orb" style={{ animationDelay: '4s' }}></div>
      <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-orange-400/10 rounded-full blur-3xl float-orb" style={{ animationDelay: '6s' }}></div>
      
      <div className="w-full max-w-md relative z-10">
        {/* Profile Image - Circular */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            {/* Subtle Glow */}
            <div className="absolute -inset-2 rounded-full blur-xl opacity-30 bg-orange-500"></div>
            
            {/* Profile Image */}
            <div className="relative w-36 h-36 rounded-full overflow-hidden border-2 border-white/10 shadow-2xl">
              <img
                src={profileImage}
                alt="Ucup Store Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Store Name with Verification Badge */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2">
            <h1 className="text-white drop-shadow-2xl">Ucup Store</h1>
            <svg 
              viewBox="0 0 24 24" 
              className="w-7 h-7 drop-shadow-lg" 
              fill="none"
            >
              <circle cx="12" cy="12" r="10" fill="#00F2EA"/>
              <path 
                d="M9 12l2 2 4-4" 
                stroke="white" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 px-4">
          <button
            onClick={onWhatsAppClick}
            className="button-shine w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl h-14 px-5 transition-all duration-200 flex items-center justify-between"
          >
            <span className="text-white">WhatsApp</span>
            <MessageCircle className="w-5 h-5 text-green-400" />
          </button>

          <button
            onClick={() => window.open('https://saweria.co/Zoee12', '_blank')}
            className="button-shine w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl h-14 px-5 transition-all duration-200 flex items-center justify-between"
          >
            <span className="text-white">Saweria</span>
            <DollarSign className="w-5 h-5 text-orange-400" />
          </button>

          <button
            onClick={() => window.open('https://www.cloudemulator.net/app/phone?externalCode=HWB01LrA', '_blank')}
            className="button-shine w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl h-14 px-5 transition-all duration-200 flex items-center justify-between"
          >
            <span className="text-white">Redfinger</span>
            <Smartphone className="w-5 h-5 text-red-400" />
          </button>

          <button
            onClick={() => window.open('https://discord.gg/dNm5UqeV', '_blank')}
            className="button-shine w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl h-14 px-5 transition-all duration-200 flex items-center justify-between"
          >
            <span className="text-white">Discord</span>
            <MessageSquare className="w-5 h-5 text-indigo-400" />
          </button>
        </div>
      </div>
      
      {/* Fixed Footer */}
      <div className="fixed bottom-0 left-0 right-0 pb-6 pt-4 bg-gradient-to-t from-black via-black to-transparent z-20">
        <p className="text-center text-gray-500 text-sm">
          © 2025 Ucup Store
        </p>
      </div>
    </div>
  );
}
