import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-gray-400">
            <span>© {new Date().getFullYear()} Max Ma</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              Built with <Heart size={14} className="text-cyan-400 fill-cyan-400" /> in Austin
            </span>
          </div>
          
          <div className="text-gray-400 text-sm">
            Designed & Developed by Max Ma
          </div>
        </div>
      </div>
    </footer>
  );
}
