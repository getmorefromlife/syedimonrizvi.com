import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Music,
} from "lucide-react";

interface AudioTrack {
  num: string;
  title: string;
  role: string;
  description: string;
  file: string;
}

const tracks: AudioTrack[] = [
  {
    num: "01",
    title: "Soft Landing",
    role: "Original Ambient Composition — Qalb Studios",
    description:
      "A contemplative, serene instrumental piece composed to accompany quiet reading and reflection.",
    file: "/audio/soft-landing.mp3",
  },
  {
    num: "02",
    title: "Paak Sar Zameen Shaad Baad",
    role: "National Anthem Arrangement — Produced by Syed Imon Rizvi (Qalb Studios)",
    description:
      "A dignified orchestral-inspired reinterpretation celebrating heritage, poise, and unity.",
    file: "/audio/paak-sar-zameen.mp3",
  },
  {
    num: "03",
    title: "Ramzaan — Children’s Nasheed",
    role: "Original Lyrics & Production — Syed Imon Rizvi",
    description:
      "A joyful, melodic Ramadan composition written to nurture young hearts in warmth and devotion.",
    file: "/audio/ramzaan-kids-song.mp3",
  },
];

function formatTime(s: number) {
  if (!isFinite(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

const StudioSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const isPlayingRef = useRef(false);

  const track = tracks[currentIndex];
  isPlayingRef.current = isPlaying;

  const handleNext = useCallback(() => {
    setCurrentIndex((i) => (i === tracks.length - 1 ? 0 : i + 1));
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(true);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentIndex((i) => (i === 0 ? tracks.length - 1 : i - 1));
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(true);
  }, []);

  const handleNextRef = useRef(handleNext);
  handleNextRef.current = handleNext;

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "metadata";
    audioRef.current = audio;

    const onTimeupdate = () => {
      if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
    };
    const onLoadedMetadata = () => {
      if (audioRef.current) setDuration(audioRef.current.duration);
    };
    const onCanPlay = () => {
      if (isPlayingRef.current && audio.paused) {
        audio.play().catch(() => setIsPlaying(false));
      }
    };
    const onEnded = () => handleNextRef.current();
    const onError = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", onTimeupdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("canplay", onCanPlay);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);

    return () => {
      audio.removeEventListener("timeupdate", onTimeupdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("canplay", onCanPlay);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      audio.pause();
      audio.src = "";
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.src = track.file;
    audio.load();
    setCurrentTime(0);
    setDuration(0);
  }, [currentIndex, track.file]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audio.src) return;
    if (isPlaying) {
      if (audio.readyState >= HTMLMediaElement.HAVE_METADATA && audio.paused) {
        audio.play().catch(() => setIsPlaying(false));
      }
    } else if (!audio.paused) {
      audio.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  const handleSeek = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const audio = audioRef.current;
      const el = progressRef.current;
      if (!audio || !el || !duration) return;
      const rect = el.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      audio.currentTime = pct * duration;
      setCurrentTime(audio.currentTime);
    },
    [duration]
  );

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <section id="studio" className="bg-background pt-28 pb-24 md:pt-36">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Editorial Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <p className="eyebrow mb-3">Qalb Studios · Audio &amp; Liturgical Craft</p>
          <h1 className="text-4xl md:text-6xl font-serif font-semibold text-foreground leading-tight">
            Original Compositions &amp; Audio Studio
          </h1>
          <p className="mt-4 text-base text-muted-foreground font-sans leading-relaxed">
            Selected musical arrangements, contemplative instrumentals, and original lyrics produced under Qalb Studios.
          </p>
        </motion.div>

        {/* Archival Obsidian Player */}
        <div className="obsidian-band rounded-xl p-8 md:p-10 border border-white/10 shadow-[0_24px_64px_rgba(15,18,24,0.18)] mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-7 border-b border-white/10">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-md bg-white/10 border border-[hsl(42,56%,62%)]/40 flex items-center justify-center text-[hsl(42,56%,62%)] shrink-0">
                <Music size={20} />
              </div>
              <div>
                <p className="eyebrow-light">Now Selected · Track {track.num}</p>
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-white mt-1">
                  {track.title}
                </h2>
                <p className="text-xs text-white/65 font-sans mt-1">{track.role}</p>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous track"
                className="w-10 h-10 rounded-md border border-white/15 bg-white/5 flex items-center justify-center text-white/80 hover:text-white hover:border-[hsl(42,56%,62%)] transition-colors"
              >
                <SkipBack size={16} />
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? "Pause track" : "Play track"}
                className="w-12 h-12 rounded-md bg-[hsl(42,56%,60%)] text-[hsl(222,28%,8%)] flex items-center justify-center hover:bg-[hsl(42,60%,68%)] transition-colors shadow-lg"
              >
                {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next track"
                className="w-10 h-10 rounded-md border border-white/15 bg-white/5 flex items-center justify-center text-white/80 hover:text-white hover:border-[hsl(42,56%,62%)] transition-colors"
              >
                <SkipForward size={16} />
              </button>
            </div>
          </div>

          {/* Progress Scrubber & Volume */}
          <div className="pt-6 space-y-4">
            <div
              ref={progressRef}
              onClick={handleSeek}
              className="h-2 w-full rounded-full bg-white/15 cursor-pointer overflow-hidden"
            >
              <div
                className="h-full bg-[hsl(42,56%,60%)] transition-all duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-white/65">
              <span>
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? "Unmute" : "Mute"}
                  className="text-white/75 hover:text-white"
                >
                  {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    setVolume(parseFloat(e.target.value));
                    if (isMuted) setIsMuted(false);
                  }}
                  aria-label="Volume"
                  className="w-24 accent-[hsl(42,56%,60%)]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Tracklist */}
        <div className="space-y-3">
          {tracks.map((t, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={t.title}
                type="button"
                onClick={() => {
                  if (active) {
                    setIsPlaying((p) => !p);
                  } else {
                    setCurrentIndex(idx);
                    setIsPlaying(true);
                  }
                }}
                className={`w-full text-left editorial-card p-6 flex items-center justify-between gap-4 transition-all ${
                  active
                    ? "border-[hsl(40,54%,40%)] bg-white shadow-md"
                    : "hover:border-[hsl(40,54%,40%)]/45"
                }`}
              >
                <div className="flex items-start gap-4">
                  <span className="font-serif text-xl font-semibold text-gold-dark/80 pt-0.5">
                    {t.num}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-foreground">
                      {t.title}
                    </h3>
                    <p className="text-xs text-gold-dark font-medium font-sans mt-0.5">
                      {t.role}
                    </p>
                    <p className="text-sm text-muted-foreground font-sans mt-1.5">
                      {t.description}
                    </p>
                  </div>
                </div>
                <span className="w-9 h-9 rounded-md bg-muted flex items-center justify-center text-foreground shrink-0">
                  {active && isPlaying ? <Pause size={15} /> : <Play size={15} className="ml-0.5" />}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StudioSection;
