import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  duration: number;
}

const dummyTracks: Track[] = [
  {
    id: 1,
    title: 'Neon Drift - Synthwave Demo',
    artist: 'AI Generation',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', // reliable public domain/CC demo tracks
    duration: 330 // approx seconds (fake metadata fallback)
  },
  {
    id: 2,
    title: 'Cybernetic Pulse - Electro',
    artist: 'AI Generation',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    duration: 315
  },
  {
    id: 3,
    title: 'Matrix Awakening - Dark Synth',
    artist: 'AI Generation',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
    duration: 360
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = dummyTracks[currentTrackIndex];

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.log('Autoplay prevented:', e));
    }
  }, [currentTrackIndex, isPlaying]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % dummyTracks.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev === 0 ? dummyTracks.length - 1 : prev - 1));
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnded = () => {
    nextTrack();
  };

  const onProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current) {
      const newTime = (Number(e.target.value) / 100) * audioRef.current.duration;
      audioRef.current.currentTime = newTime;
      setProgress(Number(e.target.value));
    }
  };

  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds)) return "0:00";
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <div className="w-full max-w-[400px] p-6 border-2 border-neon-pink rounded-xl bg-gray-900/50 backdrop-blur-sm shadow-[0_0_20px_rgba(255,0,255,0.2)]">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnded}
      />
      
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded bg-gray-800 border-2 border-neon-pink flex items-center justify-center shrink-0 shadow-[0_0_10px_#f0f]">
           <Music className="text-neon-pink w-8 h-8" />
        </div>
        <div className="overflow-hidden flex-1">
          <h3 className="font-mono text-neon-pink truncate font-bold uppercase tracking-wider text-sm mb-1 line-clamp-1" title={currentTrack.title}>
            {currentTrack.title}
          </h3>
          <p className="font-mono text-gray-400 text-xs uppercase tracking-widest">{currentTrack.artist}</p>
        </div>
      </div>

      <div className="mb-6 group">
        <input
          type="range"
          min="0"
          max="100"
          value={progress || 0}
          onChange={onProgressChange}
          className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-neon-pink"
          style={{
            background: `linear-gradient(to right, #f0f ${progress}%, #1f2937 ${progress}%)`
          }}
        />
        <div className="flex justify-between mt-2 font-mono text-[10px] text-gray-500">
          <span>{formatTime(audioRef.current?.currentTime || 0)}</span>
           <span>{formatTime(audioRef.current?.duration || currentTrack.duration)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button onClick={toggleMute} className="p-2 text-gray-400 hover:text-neon-pink transition-colors focus:outline-none">
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>

        <div className="flex items-center gap-4">
          <button onClick={prevTrack} className="p-2 text-neon-cyan hover:text-white transition-colors focus:outline-none hover:shadow-[0_0_10px_#0ff] rounded-full">
            <SkipBack size={24} fill="currentColor" />
          </button>
          
          <button 
            onClick={togglePlay} 
            className="w-14 h-14 flex items-center justify-center rounded-full bg-neon-pink text-gray-950 hover:bg-white hover:shadow-[0_0_20px_#f0f] transition-all focus:outline-none"
          >
            {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
          </button>

          <button onClick={nextTrack} className="p-2 text-neon-cyan hover:text-white transition-colors focus:outline-none hover:shadow-[0_0_10px_#0ff] rounded-full">
            <SkipForward size={24} fill="currentColor" />
          </button>
        </div>

        {/* Empty div to balance the flex spacing with the mute button */}
        <div className="w-[36px]" />
      </div>
    </div>
  );
}
