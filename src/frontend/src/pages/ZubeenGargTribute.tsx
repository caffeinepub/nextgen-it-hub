import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  Clapperboard,
  Clock,
  Film,
  Mic2,
  Music,
  Music2,
  PlayCircle,
  Search,
  Video,
  X,
  Youtube,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { useGetAllSongs } from "../hooks/useQueries";
import type { Song } from "../types/appTypes";
import { SongStyle } from "../types/appTypes";

// ---- Movies helpers ----
interface MovieItem {
  id: string;
  title: string;
  youtubeId: string;
  description: string;
  addedAt: string;
}

function loadMovies(): MovieItem[] {
  try {
    const saved = localStorage.getItem("siteMovies");
    if (saved) return JSON.parse(saved) as MovieItem[];
  } catch {
    /* ignore */
  }
  return [];
}

function extractYouTubeId(input: string): string {
  const match = input.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/,
  );
  if (match) return match[1];
  // if it looks like a bare ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(input.trim())) return input.trim();
  return input.trim();
}

interface MovieCardProps {
  movie: MovieItem;
  onClick: () => void;
  index: number;
}

function MovieCard({ movie, onClick, index }: MovieCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.06, 0.4) }}
      data-ocid={`zubeen.movies.card.${index + 1}`}
      onClick={onClick}
      className="group cursor-pointer rounded-xl overflow-hidden border transition-all duration-200"
      style={{
        background: "linear-gradient(135deg, #1A1206 0%, #0F0B00 100%)",
        borderColor: "rgba(212,175,55,0.15)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor =
          "rgba(212,175,55,0.5)";
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 4px 24px rgba(212,175,55,0.15)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor =
          "rgba(212,175,55,0.15)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
    >
      {/* Thumbnail */}
      <div className="relative" style={{ paddingBottom: "56.25%" }}>
        <img
          src={`https://img.youtube.com/vi/${movie.youtubeId}/mqdefault.jpg`}
          alt={movie.title}
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://placehold.co/320x180/1A1206/D4AF37?text=🎬+Movie";
          }}
        />
        <div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{
              background: "rgba(212,175,55,0.9)",
              boxShadow: "0 0 20px rgba(212,175,55,0.4)",
            }}
          >
            <PlayCircle size={24} style={{ color: "#0B0E14" }} />
          </div>
        </div>
        <div
          className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{
            background:
              "linear-gradient(90deg, transparent, #D4AF37, transparent)",
          }}
        />
      </div>

      {/* Info */}
      <div className="p-3">
        <h3
          className="font-bold text-sm leading-snug line-clamp-2 group-hover:text-yellow-300 transition-colors"
          style={{ color: "#F0E0A0" }}
        >
          {movie.title}
        </h3>
        {movie.description && (
          <p className="text-xs mt-1 line-clamp-2" style={{ color: "#6B5B3A" }}>
            {movie.description}
          </p>
        )}
        <div className="flex items-center gap-1.5 mt-2">
          <span
            className="text-[10px] px-1.5 py-0.5 rounded-full flex items-center gap-1"
            style={{
              background: "rgba(255,0,0,0.12)",
              color: "#FF6B6B",
              border: "1px solid rgba(255,0,0,0.2)",
            }}
          >
            <Youtube size={9} /> YouTube
          </span>
        </div>
      </div>
    </motion.div>
  );
}

interface MoviePlayerDialogProps {
  movie: MovieItem | null;
  onClose: () => void;
}

function MoviePlayerDialog({ movie, onClose }: MoviePlayerDialogProps) {
  if (!movie) return null;
  return (
    <Dialog open={!!movie} onOpenChange={onClose}>
      <DialogContent
        data-ocid="zubeen.movieplayer.dialog"
        className="max-w-3xl w-full p-0 overflow-hidden border-0"
        style={{
          background: "#0F0B00",
          border: "1px solid rgba(212,175,55,0.4)",
          boxShadow:
            "0 20px 80px rgba(0,0,0,0.9), 0 0 60px rgba(212,175,55,0.12)",
        }}
      >
        <DialogHeader className="px-6 pt-5 pb-0">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(212,175,55,0.3), rgba(180,120,20,0.2))",
                  border: "1px solid rgba(212,175,55,0.4)",
                }}
              >
                <Film size={16} style={{ color: "#D4AF37" }} />
              </div>
              <DialogTitle
                className="text-base font-bold truncate"
                style={{ color: "#F0E0A0" }}
              >
                🎬 {movie.title}
              </DialogTitle>
            </div>
            <button
              type="button"
              data-ocid="zubeen.movieplayer.close.button"
              onClick={onClose}
              className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
              style={{ color: "#5B4C2A", background: "rgba(255,255,255,0.05)" }}
            >
              <X size={14} />
            </button>
          </div>
        </DialogHeader>
        <div className="px-6 py-5">
          <div
            className="relative rounded-xl overflow-hidden"
            style={{
              paddingBottom: "56.25%",
              height: 0,
              background: "#000",
              border: "1px solid rgba(212,175,55,0.25)",
            }}
          >
            <iframe
              src={`https://www.youtube.com/embed/${movie.youtubeId}?autoplay=1&rel=0`}
              title={movie.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: "none",
              }}
            />
          </div>
          {movie.description && (
            <p className="text-sm mt-3" style={{ color: "#6B5B3A" }}>
              {movie.description}
            </p>
          )}
          <a
            href={`https://www.youtube.com/watch?v=${movie.youtubeId}`}
            target="_blank"
            rel="noreferrer"
            className="text-xs flex items-center gap-1.5 mt-2 hover:underline"
            style={{ color: "#FF6B6B" }}
          >
            <Youtube size={12} /> Watch on YouTube
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}

const PLACEHOLDER_ID = "dQw4w9WgXcQ";

function isValidYouTubeId(id: string): boolean {
  return id.length > 0 && id !== PLACEHOLDER_ID;
}

function getFeaturedMovieId(): string {
  try {
    return localStorage.getItem("zubeenFeaturedMovie") || "";
  } catch {
    return "";
  }
}

interface FeaturedMovieModalProps {
  open: boolean;
  onClose: () => void;
}

function FeaturedMovieModal({ open, onClose }: FeaturedMovieModalProps) {
  const movieId = getFeaturedMovieId();
  const hasMovie = isValidYouTubeId(movieId);
  void extractYouTubeId; // used in admin panel context

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        data-ocid="zubeen.movie.dialog"
        className="max-w-3xl w-full p-0 overflow-hidden border-0"
        style={{
          background: "#0F0B00",
          border: "1px solid rgba(212,175,55,0.4)",
          boxShadow:
            "0 20px 80px rgba(0,0,0,0.9), 0 0 60px rgba(212,175,55,0.12)",
        }}
      >
        <DialogHeader className="px-6 pt-5 pb-0">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(212,175,55,0.3), rgba(180,120,20,0.2))",
                  border: "1px solid rgba(212,175,55,0.4)",
                }}
              >
                <Clapperboard size={18} style={{ color: "#D4AF37" }} />
              </div>
              <div>
                <DialogTitle
                  className="text-base font-bold"
                  style={{ color: "#F0E0A0" }}
                >
                  🎬 Zubeen Garg — Featured Movie
                </DialogTitle>
                <p className="text-xs mt-0.5" style={{ color: "#6B5B3A" }}>
                  Handpicked from Zubeen&#39;s iconic filmography
                </p>
              </div>
            </div>
            <button
              type="button"
              data-ocid="zubeen.movie.close_button"
              onClick={onClose}
              className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
              style={{ color: "#5B4C2A", background: "rgba(255,255,255,0.05)" }}
            >
              <X size={14} />
            </button>
          </div>
        </DialogHeader>

        <div className="px-6 py-5">
          {hasMovie ? (
            <div
              className="relative rounded-xl overflow-hidden"
              style={{
                paddingBottom: "56.25%",
                height: 0,
                background: "#000",
                border: "1px solid rgba(212,175,55,0.25)",
              }}
            >
              <iframe
                src={`https://www.youtube.com/embed/${movieId}?autoplay=1&rel=0`}
                title="Zubeen Garg Featured Movie"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  border: "none",
                }}
              />
            </div>
          ) : (
            <div
              data-ocid="zubeen.movie.empty_state"
              className="rounded-xl flex flex-col items-center justify-center py-14"
              style={{
                background: "rgba(212,175,55,0.04)",
                border: "1px dashed rgba(212,175,55,0.2)",
              }}
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
                style={{ background: "rgba(212,175,55,0.1)" }}
              >
                <Clapperboard size={36} style={{ color: "#D4AF37" }} />
              </div>
              <p
                className="text-base font-bold mb-1"
                style={{ color: "#D4AF37" }}
              >
                🎬 No Featured Movie Yet
              </p>
              <p
                className="text-sm text-center max-w-xs"
                style={{ color: "#5B4C2A" }}
              >
                Admin can set a Featured Movie YouTube link from the Admin Panel
                → Songs section.
              </p>
            </div>
          )}
        </div>

        {hasMovie && (
          <div className="px-6 pb-5">
            <a
              href={`https://www.youtube.com/watch?v=${movieId}`}
              target="_blank"
              rel="noreferrer"
              className="text-xs flex items-center gap-1.5 hover:underline"
              style={{ color: "#FF6B6B" }}
            >
              <Youtube size={12} /> Watch on YouTube
            </a>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

const STYLE_LABELS: Record<string, string> = {
  bihu: "Bihu",
  romantic: "Romantic",
  modern: "Modern",
  folk: "Folk",
  devotional: "Devotional",
  patriotic: "Patriotic",
  sad: "Sad",
  dance: "Dance",
  classical: "Classical",
  children: "Children",
};

const STYLE_COLORS: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  bihu: {
    bg: "rgba(212,175,55,0.2)",
    text: "#D4AF37",
    border: "rgba(212,175,55,0.4)",
  },
  romantic: {
    bg: "rgba(236,72,153,0.18)",
    text: "#F472B6",
    border: "rgba(236,72,153,0.3)",
  },
  modern: {
    bg: "rgba(99,102,241,0.18)",
    text: "#A5B4FC",
    border: "rgba(99,102,241,0.3)",
  },
  folk: {
    bg: "rgba(34,197,94,0.15)",
    text: "#4ADE80",
    border: "rgba(34,197,94,0.3)",
  },
  devotional: {
    bg: "rgba(251,146,60,0.18)",
    text: "#FD9926",
    border: "rgba(251,146,60,0.3)",
  },
  patriotic: {
    bg: "rgba(239,68,68,0.18)",
    text: "#FCA5A5",
    border: "rgba(239,68,68,0.3)",
  },
  sad: {
    bg: "rgba(148,163,184,0.18)",
    text: "#94A3B8",
    border: "rgba(148,163,184,0.3)",
  },
  dance: {
    bg: "rgba(232,121,249,0.18)",
    text: "#E879F9",
    border: "rgba(232,121,249,0.3)",
  },
  classical: {
    bg: "rgba(212,175,55,0.12)",
    text: "#B8953F",
    border: "rgba(212,175,55,0.25)",
  },
  children: {
    bg: "rgba(52,211,153,0.18)",
    text: "#34D399",
    border: "rgba(52,211,153,0.3)",
  },
};

const LANG_COLORS: Record<string, { bg: string; text: string }> = {
  assamese: { bg: "rgba(212,175,55,0.12)", text: "#D4AF37" },
  hindi: { bg: "rgba(99,102,241,0.15)", text: "#A5B4FC" },
  bengali: { bg: "rgba(236,72,153,0.12)", text: "#F472B6" },
  bodo: { bg: "rgba(34,197,94,0.12)", text: "#4ADE80" },
  nepali: { bg: "rgba(251,146,60,0.12)", text: "#FD9926" },
  mixed: { bg: "rgba(148,163,184,0.12)", text: "#94A3B8" },
};

interface SongCardProps {
  song: Song;
  index: number;
  onClick: () => void;
}

function SongCard({ song, index, onClick }: SongCardProps) {
  const styleColor = STYLE_COLORS[song.style] ?? STYLE_COLORS.bihu;
  const langColor = LANG_COLORS[song.language] ?? LANG_COLORS.assamese;
  const hasVideo = isValidYouTubeId(song.youtubeId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.3) }}
      data-ocid={`zubeen.songs.card.${index + 1}`}
      onClick={onClick}
      className="group relative cursor-pointer rounded-xl border transition-all duration-200 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1A1206 0%, #0F0B00 100%)",
        borderColor: "rgba(212,175,55,0.15)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor =
          "rgba(212,175,55,0.5)";
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 4px 24px rgba(212,175,55,0.1)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor =
          "rgba(212,175,55,0.15)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{
          background:
            "linear-gradient(90deg, transparent, #D4AF37, transparent)",
        }}
      />
      <div className="p-4 flex items-start gap-3">
        <div
          className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center mt-0.5"
          style={{
            background: styleColor.bg,
            border: `1px solid ${styleColor.border}`,
          }}
        >
          <Music2 size={16} style={{ color: styleColor.text }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3
              className="font-bold text-sm leading-tight line-clamp-2 group-hover:text-yellow-300 transition-colors"
              style={{ color: "#F0E0A0" }}
            >
              {song.title}
            </h3>
            <div
              className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              style={{
                background: "rgba(212,175,55,0.2)",
                border: "1px solid rgba(212,175,55,0.4)",
              }}
            >
              <PlayCircle size={14} style={{ color: "#D4AF37" }} />
            </div>
          </div>
          <p className="text-xs mt-1 truncate" style={{ color: "#8B7355" }}>
            {song.album}
          </p>
          <div className="flex flex-wrap items-center gap-1.5 mt-2">
            <span
              className="text-xs px-1.5 py-0.5 rounded"
              style={{ background: "rgba(255,255,255,0.06)", color: "#6B5B3A" }}
            >
              {song.year.toString()}
            </span>
            <span
              className="text-xs px-1.5 py-0.5 rounded-full"
              style={{
                background: styleColor.bg,
                color: styleColor.text,
                border: `1px solid ${styleColor.border}`,
              }}
            >
              {STYLE_LABELS[song.style] ?? song.style}
            </span>
            <span
              className="text-xs px-1.5 py-0.5 rounded-full"
              style={{ background: langColor.bg, color: langColor.text }}
            >
              {song.language.charAt(0).toUpperCase() + song.language.slice(1)}
            </span>
            <span
              className="text-xs flex items-center gap-0.5"
              style={{ color: "#5B4C2A" }}
            >
              <Clock size={10} />
              {song.duration}
            </span>
            {hasVideo && (
              <span
                className="text-xs px-1.5 py-0.5 rounded-full flex items-center gap-1"
                style={{
                  background: "rgba(255,0,0,0.12)",
                  color: "#FF6B6B",
                  border: "1px solid rgba(255,0,0,0.2)",
                }}
              >
                <Youtube size={9} /> Video
              </span>
            )}
          </div>
          {song.movie && (
            <div className="flex items-center gap-1 mt-1.5">
              <Film size={10} style={{ color: "#6B5B3A" }} />
              <span className="text-xs truncate" style={{ color: "#6B5B3A" }}>
                {song.movie}
              </span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

interface SongPopupProps {
  song: Song | null;
  open: boolean;
  onClose: () => void;
}

function SongPopup({ song, open, onClose }: SongPopupProps) {
  if (!song) return null;
  const styleColor = STYLE_COLORS[song.style] ?? STYLE_COLORS.bihu;
  const langColor = LANG_COLORS[song.language] ?? LANG_COLORS.assamese;
  const hasVideo = isValidYouTubeId(song.youtubeId);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        data-ocid="zubeen.song.dialog"
        className="max-w-2xl w-full p-0 overflow-hidden border-0"
        style={{
          background: "#0F0B00",
          border: "1px solid rgba(212,175,55,0.3)",
          boxShadow:
            "0 20px 80px rgba(0,0,0,0.8), 0 0 40px rgba(212,175,55,0.08)",
        }}
      >
        <DialogHeader className="px-6 pt-6 pb-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div
                className="w-12 h-12 flex-shrink-0 rounded-xl flex items-center justify-center"
                style={{
                  background: styleColor.bg,
                  border: `1px solid ${styleColor.border}`,
                }}
              >
                <Music size={20} style={{ color: styleColor.text }} />
              </div>
              <div className="min-w-0">
                <DialogTitle
                  className="text-lg font-bold leading-tight"
                  style={{ color: "#F0E0A0" }}
                >
                  {song.title}
                </DialogTitle>
                <p
                  className="text-sm mt-0.5 truncate"
                  style={{ color: "#8B7355" }}
                >
                  {song.album}
                  {song.movie ? ` • ${song.movie}` : ""}
                </p>
              </div>
            </div>
            <button
              type="button"
              data-ocid="zubeen.song.close_button"
              onClick={onClose}
              className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
              style={{ color: "#5B4C2A", background: "rgba(255,255,255,0.05)" }}
            >
              <X size={14} />
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <span
              className="text-xs px-2.5 py-1 rounded-full font-medium"
              style={{
                background: styleColor.bg,
                color: styleColor.text,
                border: `1px solid ${styleColor.border}`,
              }}
            >
              {STYLE_LABELS[song.style] ?? song.style}
            </span>
            <span
              className="text-xs px-2.5 py-1 rounded-full"
              style={{ background: langColor.bg, color: langColor.text }}
            >
              {song.language.charAt(0).toUpperCase() + song.language.slice(1)}
            </span>
            <span
              className="text-xs px-2.5 py-1 rounded flex items-center gap-1"
              style={{ background: "rgba(255,255,255,0.06)", color: "#8B7355" }}
            >
              <Clock size={11} /> {song.duration}
            </span>
            <span
              className="text-xs px-2.5 py-1 rounded"
              style={{ background: "rgba(255,255,255,0.06)", color: "#6B5B3A" }}
            >
              {song.year.toString()}
            </span>
            {song.movie && (
              <span
                className="text-xs px-2.5 py-1 rounded flex items-center gap-1"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  color: "#8B7355",
                }}
              >
                <Film size={11} /> {song.movie}
              </span>
            )}
          </div>
        </DialogHeader>
        <div className="px-6 py-5">
          {hasVideo ? (
            <div
              className="relative rounded-xl overflow-hidden"
              style={{
                paddingBottom: "56.25%",
                height: 0,
                background: "#000",
                border: "1px solid rgba(212,175,55,0.2)",
              }}
            >
              <iframe
                src={`https://www.youtube.com/embed/${song.youtubeId}?autoplay=1&rel=0`}
                title={song.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  border: "none",
                }}
              />
            </div>
          ) : (
            <div
              data-ocid="zubeen.song.preview.empty_state"
              className="rounded-xl flex flex-col items-center justify-center py-12"
              style={{
                background: "rgba(212,175,55,0.05)",
                border: "1px dashed rgba(212,175,55,0.2)",
              }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                style={{ background: "rgba(212,175,55,0.1)" }}
              >
                <Music size={28} style={{ color: "#D4AF37" }} />
              </div>
              <p className="text-sm font-medium" style={{ color: "#D4AF37" }}>
                🎵 Preview not available for this song
              </p>
              <p className="text-xs mt-1" style={{ color: "#5B4C2A" }}>
                YouTube link not yet added for this track
              </p>
              <p className="text-xs mt-3" style={{ color: "#3A3020" }}>
                Admin can add the YouTube ID via the Admin Panel
              </p>
            </div>
          )}
        </div>
        {hasVideo && (
          <div className="px-6 pb-5">
            <a
              href={`https://www.youtube.com/watch?v=${song.youtubeId}`}
              target="_blank"
              rel="noreferrer"
              className="text-xs flex items-center gap-1.5 hover:underline"
              style={{ color: "#FF6B6B" }}
            >
              <Youtube size={12} /> Watch on YouTube
            </a>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

const TABS = [
  { value: "all", label: "All Songs", style: null },
  { value: "bihu", label: "Bihu", style: SongStyle.bihu },
  { value: "romantic", label: "Romantic", style: SongStyle.romantic },
  { value: "modern", label: "Modern", style: SongStyle.modern },
  { value: "folk", label: "Folk", style: SongStyle.folk },
  { value: "devotional", label: "Devotional", style: SongStyle.devotional },
  { value: "patriotic", label: "Patriotic", style: SongStyle.patriotic },
  { value: "sad", label: "Sad", style: SongStyle.sad },
  { value: "dance", label: "Dance", style: SongStyle.dance },
  { value: "classical", label: "Classical", style: SongStyle.classical },
  { value: "children", label: "Children", style: SongStyle.children },
];

export default function ZubeenGargTribute() {
  const { data: songs = [] } = useGetAllSongs();
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [popupOpen, setPopupOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [movieModalOpen, setMovieModalOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<MovieItem | null>(null);
  const [mainSection, setMainSection] = useState<"songs" | "movies">("songs");

  // Load movies from localStorage
  const movies = useMemo(() => loadMovies(), []);

  const handleCardClick = (song: Song) => {
    setSelectedSong(song);
    setPopupOpen(true);
  };

  const filteredSongs = useMemo(() => {
    const tab = TABS.find((t) => t.value === activeTab);
    let list = songs;
    if (tab?.style) {
      list = list.filter((s) => s.style === tab.style);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.album.toLowerCase().includes(q) ||
          s.movie.toLowerCase().includes(q),
      );
    }
    return list;
  }, [songs, activeTab, search]);

  return (
    <div
      className="min-h-screen"
      style={{ background: "#0B0E14", color: "#E8D5A0" }}
    >
      <header
        className="sticky top-0 z-40"
        style={{
          background: "rgba(11,14,20,0.92)",
          borderBottom: "1px solid rgba(212,175,55,0.2)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              data-ocid="zubeen.back.button"
              variant="ghost"
              size="sm"
              onClick={() => window.location.assign("/")}
              className="gap-1.5 text-sm"
              style={{ color: "#8B7355" }}
            >
              <ArrowLeft size={15} /> Home
            </Button>
            <div
              className="hidden sm:block w-px h-5"
              style={{ background: "rgba(212,175,55,0.2)" }}
            />
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(212,175,55,0.3), rgba(180,120,20,0.2))",
                  border: "1px solid rgba(212,175,55,0.3)",
                }}
              >
                <Mic2 size={16} style={{ color: "#D4AF37" }} />
              </div>
              <div>
                <h1
                  className="font-bold text-base leading-tight"
                  style={{ color: "#D4AF37" }}
                >
                  🎵 Zubeen Garg
                </h1>
                <p
                  className="text-[10px] leading-none"
                  style={{ color: "#5B4C2A" }}
                >
                  Voice of Assam
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              style={{
                background: "rgba(212,175,55,0.12)",
                color: "#D4AF37",
                border: "1px solid rgba(212,175,55,0.25)",
              }}
            >
              {songs.length}+ Songs
            </Badge>
            {movies.length > 0 && (
              <Badge
                style={{
                  background: "rgba(255,0,0,0.12)",
                  color: "#FF6B6B",
                  border: "1px solid rgba(255,0,0,0.2)",
                }}
              >
                {movies.length} Movies
              </Badge>
            )}
          </div>
        </div>
      </header>

      <div
        className="relative py-12 px-4 overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(212,175,55,0.12) 0%, transparent 70%)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-8"
        >
          {/* Photo */}
          <div className="flex-shrink-0 flex items-center justify-center">
            <div
              className="relative"
              style={{
                borderRadius: "50%",
                padding: "4px",
                background:
                  "linear-gradient(135deg, #D4AF37, #B8860B, #D4AF37)",
                boxShadow:
                  "0 0 40px rgba(212,175,55,0.5), 0 0 80px rgba(212,175,55,0.2)",
              }}
            >
              <img
                src="/assets/generated/zubeen-garg-portrait.dim_600x700.jpg"
                alt="Zubeen Garg — Voice of Assam"
                className="w-44 h-44 sm:w-52 sm:h-52 rounded-full object-cover object-top"
                style={{
                  border: "3px solid #0F0B00",
                }}
              />
            </div>
          </div>

          {/* Text */}
          <div className="text-center sm:text-left flex-1">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 text-xs font-medium"
              style={{
                background: "rgba(212,175,55,0.1)",
                border: "1px solid rgba(212,175,55,0.25)",
                color: "#D4AF37",
              }}
            >
              <Music size={12} /> Tribute to the Golden Voice
            </div>
            <h2
              className="text-3xl sm:text-4xl font-bold mb-3"
              style={{
                color: "#D4AF37",
                textShadow: "0 0 40px rgba(212,175,55,0.3)",
              }}
            >
              Zubeen Garg
            </h2>
            <p
              className="text-sm mb-2 font-medium"
              style={{ color: "#B8953F" }}
            >
              ✨ Voice of Assam • Legendary Playback Singer • Music Director
            </p>
            <p className="text-sm max-w-lg" style={{ color: "#6B5B3A" }}>
              Explore the vast catalogue of 40,000+ songs by the immortal voice
              of Assam. Click any song card to play it.
            </p>

            {/* Featured Movie Button */}
            <div className="mt-5">
              <motion.button
                type="button"
                data-ocid="zubeen.movie.button"
                onClick={() => setMovieModalOpen(true)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full font-bold text-sm cursor-pointer"
                style={{
                  background:
                    "linear-gradient(135deg, #8B0000, #6B0000, #3A0000)",
                  color: "#FFD700",
                  border: "1px solid rgba(212,175,55,0.5)",
                  boxShadow:
                    "0 0 24px rgba(212,175,55,0.2), 0 4px 20px rgba(0,0,0,0.5)",
                }}
              >
                <Clapperboard size={16} style={{ color: "#D4AF37" }} />
                <span>🎬 Watch Featured Movie</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        {/* Section Toggle: Songs / Movies */}
        <div
          className="flex items-center gap-2 mb-6 p-1 rounded-xl w-fit"
          style={{
            background: "rgba(212,175,55,0.06)",
            border: "1px solid rgba(212,175,55,0.15)",
          }}
        >
          <button
            type="button"
            data-ocid="zubeen.section.songs.button"
            onClick={() => setMainSection("songs")}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all"
            style={{
              background:
                mainSection === "songs"
                  ? "rgba(212,175,55,0.2)"
                  : "transparent",
              color: mainSection === "songs" ? "#D4AF37" : "#8B7355",
              border:
                mainSection === "songs"
                  ? "1px solid rgba(212,175,55,0.4)"
                  : "1px solid transparent",
            }}
          >
            <Music2 size={14} /> Songs
          </button>
          <button
            type="button"
            data-ocid="zubeen.section.movies.button"
            onClick={() => setMainSection("movies")}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all"
            style={{
              background:
                mainSection === "movies" ? "rgba(255,0,0,0.12)" : "transparent",
              color: mainSection === "movies" ? "#FF6B6B" : "#8B7355",
              border:
                mainSection === "movies"
                  ? "1px solid rgba(255,0,0,0.2)"
                  : "1px solid transparent",
            }}
          >
            <Video size={14} /> Movies{" "}
            {movies.length > 0 && `(${movies.length})`}
          </button>
        </div>

        {/* Movies Section */}
        {mainSection === "movies" && (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(212,175,55,0.3), rgba(180,120,20,0.2))",
                  border: "1px solid rgba(212,175,55,0.4)",
                }}
              >
                <Clapperboard size={18} style={{ color: "#D4AF37" }} />
              </div>
              <div>
                <h2 className="font-bold text-lg" style={{ color: "#D4AF37" }}>
                  🎬 Zubeen Garg Movies
                </h2>
                <p className="text-xs" style={{ color: "#6B5B3A" }}>
                  Admin-curated movie collection from Zubeen Garg's filmography
                </p>
              </div>
            </div>

            {movies.length === 0 ? (
              <div
                data-ocid="zubeen.movies.empty_state"
                className="text-center py-16 rounded-2xl"
                style={{
                  background: "rgba(212,175,55,0.04)",
                  border: "1px dashed rgba(212,175,55,0.2)",
                }}
              >
                <Clapperboard
                  size={40}
                  className="mx-auto mb-3"
                  style={{ color: "#3A3020" }}
                />
                <p className="font-medium mb-1" style={{ color: "#D4AF37" }}>
                  No Movies Added Yet
                </p>
                <p className="text-sm" style={{ color: "#5B4C2A" }}>
                  Admin can add movies from the Admin Panel → Movies tab.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                <AnimatePresence mode="popLayout">
                  {movies.map((movie, i) => (
                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      index={i}
                      onClick={() => setSelectedMovie(movie)}
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        )}

        {/* Songs Section */}
        {mainSection === "songs" && (
          <>
            <div className="relative max-w-md mb-6">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: "#5B4C2A" }}
              />
              <Input
                data-ocid="zubeen.search.input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search songs, albums..."
                className="pl-9 text-sm"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  borderColor: "rgba(212,175,55,0.2)",
                  color: "#E8D5A0",
                }}
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: "#5B4C2A" }}
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <Tabs
              value={activeTab}
              onValueChange={(v) => {
                setActiveTab(v);
              }}
            >
              <div className="overflow-x-auto pb-2 mb-6 -mx-4 px-4">
                <TabsList
                  data-ocid="zubeen.style.tab"
                  className="h-auto gap-1 p-1 flex w-max"
                  style={{
                    background: "rgba(212,175,55,0.06)",
                    border: "1px solid rgba(212,175,55,0.15)",
                  }}
                >
                  {TABS.map((tab) => (
                    <TabsTrigger
                      key={tab.value}
                      value={tab.value}
                      data-ocid={`zubeen.${tab.value}.tab`}
                      className="text-xs px-3 py-1.5 rounded-md whitespace-nowrap data-[state=active]:text-black"
                      style={{ color: "#8B7355" }}
                    >
                      {tab.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              <div className="flex items-center justify-between mb-4">
                <p className="text-xs" style={{ color: "#5B4C2A" }}>
                  {filteredSongs.length} song
                  {filteredSongs.length !== 1 ? "s" : ""}
                  {search ? ` for "${search}"` : ""}
                </p>
              </div>

              {TABS.map((tab) => (
                <TabsContent key={tab.value} value={tab.value}>
                  {filteredSongs.length === 0 ? (
                    <div
                      data-ocid="zubeen.songs.empty_state"
                      className="text-center py-16 rounded-2xl"
                      style={{ background: "rgba(255,255,255,0.02)" }}
                    >
                      <Music
                        size={40}
                        className="mx-auto mb-3"
                        style={{ color: "#3A3020" }}
                      />
                      <p style={{ color: "#5B4C2A" }}>
                        No songs found. Try a different search.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                      <AnimatePresence mode="popLayout">
                        {filteredSongs.map((song, i) => (
                          <SongCard
                            key={song.id.toString()}
                            song={song}
                            index={i}
                            onClick={() => handleCardClick(song)}
                          />
                        ))}
                      </AnimatePresence>
                    </div>
                  )}
                </TabsContent>
              ))}
            </Tabs>
          </>
        )}
      </div>

      <SongPopup
        song={selectedSong}
        open={popupOpen}
        onClose={() => setPopupOpen(false)}
      />

      <FeaturedMovieModal
        open={movieModalOpen}
        onClose={() => setMovieModalOpen(false)}
      />

      <MoviePlayerDialog
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />

      <div
        className="text-center py-8 px-4"
        style={{ borderTop: "1px solid rgba(212,175,55,0.1)" }}
      >
        <p className="text-xs" style={{ color: "#3A3020" }}>
          A tribute to the immortal voice of Assam. Showing songs from Zubeen
          Garg&apos;s vast catalogue of 40,000+ recordings.
        </p>
        <p className="text-xs mt-2" style={{ color: "#2A2015" }}>
          &copy; {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noreferrer"
            style={{ color: "#D4AF37" }}
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
