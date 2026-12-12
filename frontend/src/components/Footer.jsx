const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#9E9389]">
      <div>© {CURRENT_YEAR} Piyush Gawade · 3D Visualization Artist</div>
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#DE6828]" />
        Built with React · Tailwind CSS · Three.js
      </div>
    </footer>
  );
}
