import { 
  FacebookLogo, 
  InstagramLogo, 
  XLogo, 
  LinkedinLogo, 
  YoutubeLogo 
} from '@phosphor-icons/react';

export function Footer() {
  return (
    <footer className="bg-[#0f172a] text-slate-400 py-10 mt-auto border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="text-sm space-y-1 text-center md:text-left">
          <p>© 2026 Tech Nexus.</p>
          <p className="text-xs text-slate-500">
            Esta empresa e todas as informações são fictícias e criadas exclusivamente para fins educacionais.
          </p>
        </div>

        <div className="flex items-center gap-6 text-2xl text-slate-300">
          <a href="#" className="hover:text-blue-500 transition-colors" aria-label="Facebook">
            <FacebookLogo />
          </a>
          <a href="#" className="hover:text-pink-500 transition-colors" aria-label="Instagram">
            <InstagramLogo />
          </a>
          <a href="#" className="hover:text-white transition-colors" aria-label="X (Twitter)">
            <XLogo />
          </a>
          <a href="#" className="hover:text-blue-400 transition-colors" aria-label="LinkedIn">
            <LinkedinLogo />
          </a>
          <a href="#" className="hover:text-red-500 transition-colors" aria-label="YouTube">
            <YoutubeLogo />
          </a>
        </div>

      </div>
    </footer>
  );
}