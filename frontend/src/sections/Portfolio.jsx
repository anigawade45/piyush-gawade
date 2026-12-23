import { useState, useRef } from 'react';
import { Film, Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import PassageGallery from '../components/PassageGallery';

export default function Portfolio() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <section
      id="portfolio"
      className="relative bg-[#0B0B0A] border-t border-[rgba(214,164,95,0.20)]"
    >
      {/* Full-Page Selected Works Heading + Edge-to-Edge Passage Gallery */}
      <div className="min-h-[82svh] lg:h-screen lg:min-h-[620px] flex flex-col pt-20 sm:pt-22">
        <div className="max-w-7xl w-full mx-auto px-5 sm:px-6 lg:px-10 pb-4 sm:pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 sm:gap-3 shrink-0">
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F0E8] leading-[1.0]">
            Selected{' '}
            <span className="font-editorial italic font-semibold gradient-text-gold">
              Works.
            </span>
          </h2>
          <p className="text-[#A5A096] max-w-sm text-xs sm:text-sm leading-relaxed sm:text-right">
            A collection of visual experiments, crafted environments, and detailed 3D
            explorations.
          </p>
        </div>

        <div className="flex-1 w-full min-h-0">
          <PassageGallery items={PROJECTS} />
        </div>
      </div>

      {/* Featured 3D Visualization Showreel */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
        <div className="rounded-2xl overflow-hidden bg-[#141310] border border-[rgba(214,164,95,0.20)] sunset-border-glow">
          <div className="px-6 py-4 border-b border-[rgba(214,164,95,0.20)] flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-[#D6A45F]">
              <Film className="w-4 h-4 text-[#B9784D]" />
              3D Visualization Showreel — Piyush Gawade
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B0B0A] border border-[rgba(214,164,95,0.20)] hover:border-[#D6A45F] font-mono text-[11px] text-[#D6A45F] cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {isPlaying ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B0B0A] border border-[rgba(214,164,95,0.20)] hover:border-[#D6A45F] font-mono text-[11px] text-[#F4F0E8] cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                {isMuted ? 'Unmute' : 'Mute'}
              </button>
            </div>
          </div>

          <div className="relative aspect-[16/9] w-full bg-[#0B0B0A]">
            <video
              ref={videoRef}
              src="/images/video.mp4"
              autoPlay
              loop
              muted
              playsInline
              controls
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
