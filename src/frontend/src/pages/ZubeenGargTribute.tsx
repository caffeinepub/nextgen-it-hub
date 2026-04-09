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
  BookOpen,
  Clapperboard,
  Clock,
  ExternalLink,
  Film,
  Image,
  Mic2,
  Music,
  Music2,
  PlayCircle,
  Search,
  ShoppingCart,
  Star,
  Trophy,
  Video,
  X,
  Youtube,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { useGetAllSongs } from "../hooks/useQueries";
import type { Song } from "../types/appTypes";
import { SongStyle } from "../types/appTypes";
import type {
  ZubeenAchievement,
  ZubeenBook,
  ZubeenPhoto,
} from "../utils/localData";
import {
  getZubeenAchievements,
  getZubeenBooks,
  getZubeenPhotos,
} from "../utils/localData";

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
  void extractYouTubeId;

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

// ---- Biography Modal ----
function BiographyModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        data-ocid="zubeen.biography.dialog"
        className="max-w-2xl w-full p-0 overflow-hidden border-0"
        style={{
          background: "#0B0E14",
          border: "1px solid rgba(212,175,55,0.4)",
          boxShadow:
            "0 20px 80px rgba(0,0,0,0.95), 0 0 60px rgba(212,175,55,0.15)",
          maxHeight: "90vh",
        }}
      >
        {/* Watermark */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <img
            src="/assets/generated/zubeen-garg-portrait.dim_600x700.jpg"
            alt=""
            style={{
              width: "70%",
              objectFit: "contain",
              opacity: 0.045,
              filter:
                "sepia(0.9) hue-rotate(5deg) saturate(1.4) brightness(0.85)",
              userSelect: "none",
            }}
          />
        </div>

        <div
          className="relative z-10 flex flex-col"
          style={{ maxHeight: "90vh" }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-6 py-5 flex-shrink-0"
            style={{ borderBottom: "1px solid rgba(212,175,55,0.2)" }}
          >
            <div>
              <DialogTitle
                className="text-2xl font-bold"
                style={{
                  background:
                    "linear-gradient(135deg, #D4AF37, #F0E0A0, #B8860B)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Heartthrob Zubeen Garg
              </DialogTitle>
              <p className="text-sm mt-1" style={{ color: "#B8953F" }}>
                ✨ Fully Life Achievement
              </p>
            </div>
            <button
              type="button"
              data-ocid="zubeen.biography.close.button"
              onClick={onClose}
              className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-colors"
              style={{ color: "#5B4C2A", background: "rgba(212,175,55,0.1)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(255,80,80,0.2)";
                (e.currentTarget as HTMLButtonElement).style.color = "#FF6B6B";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(212,175,55,0.1)";
                (e.currentTarget as HTMLButtonElement).style.color = "#5B4C2A";
              }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Scrollable content */}
          <div className="overflow-y-auto flex-1 px-6 py-5 space-y-6">
            {/* Early Life */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-1 h-5 rounded-full flex-shrink-0"
                  style={{ background: "#D4AF37" }}
                />
                <h3
                  className="font-bold text-base"
                  style={{ color: "#D4AF37" }}
                >
                  Early Life
                </h3>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#C8B890" }}
              >
                Zubeen Garg was born on{" "}
                <strong style={{ color: "#F0E0A0" }}>17 June 1971</strong> in{" "}
                <strong style={{ color: "#F0E0A0" }}>
                  Baihata Chariali, Kamrup district, Assam
                </strong>
                , India. From a very young age, he showed an extraordinary
                passion for music. Growing up in the lush heartland of Assam, he
                was deeply influenced by the traditional Bihu music and folk
                songs of the region. His father, Hemanta Garg, was also
                musically inclined and nurtured Zubeen's talent from childhood.
              </p>
            </section>

            <div
              className="h-px"
              style={{ background: "rgba(212,175,55,0.15)" }}
            />

            {/* Music Career */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-1 h-5 rounded-full flex-shrink-0"
                  style={{ background: "#D4AF37" }}
                />
                <h3
                  className="font-bold text-base"
                  style={{ color: "#D4AF37" }}
                >
                  Music Career
                </h3>
              </div>
              <p
                className="text-sm leading-relaxed mb-3"
                style={{ color: "#C8B890" }}
              >
                Zubeen began his professional music journey in the late 1980s,
                quickly rising to become Assam's most beloved singer. He has
                recorded over{" "}
                <strong style={{ color: "#F0E0A0" }}>40,000+ songs</strong>{" "}
                across multiple languages — Assamese, Hindi, Bengali, Bodo,
                Nepali, Mising, Karbi, and more — making him one of the most
                prolific singers in India's music history.
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#C8B890" }}
              >
                His versatile voice effortlessly transitions between romantic
                ballads, devotional songs, patriotic compositions, and the
                vibrant Bihu folk tradition. He has collaborated with some of
                India's greatest music directors including A.R. Rahman,
                Shankar-Ehsaan-Loy, and Pritam.
              </p>
            </section>

            <div
              className="h-px"
              style={{ background: "rgba(212,175,55,0.15)" }}
            />

            {/* Bollywood Achievements */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-1 h-5 rounded-full flex-shrink-0"
                  style={{ background: "#D4AF37" }}
                />
                <h3
                  className="font-bold text-base"
                  style={{ color: "#D4AF37" }}
                >
                  Bollywood Journey
                </h3>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#C8B890" }}
              >
                Zubeen made a significant impact in Bollywood, lending his
                iconic voice to hit films such as "Dil Dosti Etc" (2007),
                "Gangster" (2006), "Life in a Metro" (2007), and many more. His
                Bollywood songs have garnered millions of listeners and brought
                the unique North-Eastern flavor to mainstream Indian cinema. He
                was nominated for the{" "}
                <strong style={{ color: "#F0E0A0" }}>
                  National Film Award for Best Playback Singer
                </strong>{" "}
                for the Assamese film "Daman" (2001).
              </p>
            </section>

            <div
              className="h-px"
              style={{ background: "rgba(212,175,55,0.15)" }}
            />

            {/* Awards */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-1 h-5 rounded-full flex-shrink-0"
                  style={{ background: "#D4AF37" }}
                />
                <h3
                  className="font-bold text-base"
                  style={{ color: "#D4AF37" }}
                >
                  Awards &amp; Honours
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  { icon: "🏆", text: "Sangeet Natak Akademi Award (2019)" },
                  { icon: "🎖️", text: "Filmfare Award East — Best Singer" },
                  { icon: "🌟", text: "National Film Award Nomination" },
                  { icon: "🏅", text: "Boro Academy Award (2015)" },
                  { icon: "🎵", text: "Voice of North-East India" },
                  { icon: "💫", text: "Assam Ratna Honour" },
                ].map((award) => (
                  <div
                    key={award.text}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg"
                    style={{
                      background: "rgba(212,175,55,0.07)",
                      border: "1px solid rgba(212,175,55,0.15)",
                    }}
                  >
                    <span>{award.icon}</span>
                    <span className="text-xs" style={{ color: "#C8B890" }}>
                      {award.text}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <div
              className="h-px"
              style={{ background: "rgba(212,175,55,0.15)" }}
            />

            {/* Personal Life */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-1 h-5 rounded-full flex-shrink-0"
                  style={{ background: "#D4AF37" }}
                />
                <h3
                  className="font-bold text-base"
                  style={{ color: "#D4AF37" }}
                >
                  Personal Life &amp; Legacy
                </h3>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#C8B890" }}
              >
                Beyond his music, Zubeen Garg is known for his deep love for
                Assam and its people. He has been involved in numerous social
                initiatives, including helping flood victims, orphans, and
                promoting Assamese culture globally. He is also a trained actor,
                having appeared in several Assamese films. His legacy is
                immortalized in the hearts of millions across North-East India
                who grew up listening to his golden voice — truly making him the{" "}
                <strong style={{ color: "#F0E0A0" }}>
                  immortal voice of Assam
                </strong>
                .
              </p>
            </section>

            <div className="pb-2" />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ---- Culture Factory Modal ----
const ACHIEVEMENT_CATEGORY_COLORS: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  Bollywood: {
    bg: "rgba(236,72,153,0.15)",
    text: "#F472B6",
    border: "rgba(236,72,153,0.3)",
  },
  Regional: {
    bg: "rgba(34,197,94,0.15)",
    text: "#4ADE80",
    border: "rgba(34,197,94,0.3)",
  },
  Award: {
    bg: "rgba(212,175,55,0.2)",
    text: "#D4AF37",
    border: "rgba(212,175,55,0.4)",
  },
  Other: {
    bg: "rgba(148,163,184,0.15)",
    text: "#94A3B8",
    border: "rgba(148,163,184,0.3)",
  },
};

function CultureFactoryModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const books = useMemo(() => getZubeenBooks(), []);
  const photos = useMemo(() => getZubeenPhotos(), []);
  const achievements = useMemo(() => getZubeenAchievements(), []);
  const [cfTab, setCfTab] = useState<"books" | "gallery" | "prizes">("books");

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        data-ocid="zubeen.culturefactory.dialog"
        className="max-w-3xl w-full p-0 overflow-hidden border-0"
        style={{
          background: "#0B0E14",
          border: "1px solid rgba(212,175,55,0.4)",
          boxShadow:
            "0 20px 80px rgba(0,0,0,0.95), 0 0 60px rgba(212,175,55,0.15)",
          maxHeight: "90vh",
        }}
      >
        {/* Watermark */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <img
            src="/assets/generated/zubeen-garg-portrait.dim_600x700.jpg"
            alt=""
            style={{
              width: "70%",
              objectFit: "contain",
              opacity: 0.045,
              filter:
                "sepia(0.9) hue-rotate(5deg) saturate(1.4) brightness(0.85)",
              userSelect: "none",
            }}
          />
        </div>

        <div
          className="relative z-10 flex flex-col"
          style={{ maxHeight: "90vh" }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-6 py-5 flex-shrink-0"
            style={{ borderBottom: "1px solid rgba(212,175,55,0.2)" }}
          >
            <div>
              <DialogTitle
                className="text-2xl font-bold"
                style={{
                  background:
                    "linear-gradient(135deg, #D4AF37, #F0E0A0, #B8860B)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Zubeen Culture Factory
              </DialogTitle>
              <p className="text-xs mt-1" style={{ color: "#8B7355" }}>
                Books · Photo Gallery · Prizes &amp; Achievements
              </p>
            </div>
            <button
              type="button"
              data-ocid="zubeen.culturefactory.close.button"
              onClick={onClose}
              className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-colors"
              style={{ color: "#5B4C2A", background: "rgba(212,175,55,0.1)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(255,80,80,0.2)";
                (e.currentTarget as HTMLButtonElement).style.color = "#FF6B6B";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(212,175,55,0.1)";
                (e.currentTarget as HTMLButtonElement).style.color = "#5B4C2A";
              }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Tab Navigation */}
          <div
            className="flex items-center gap-1 px-6 py-3 flex-shrink-0"
            style={{ borderBottom: "1px solid rgba(212,175,55,0.12)" }}
          >
            {(
              [
                { key: "books", label: "📚 Books", icon: BookOpen },
                { key: "gallery", label: "📸 Photo Gallery", icon: Image },
                {
                  key: "prizes",
                  label: "🏆 Prizes & Achievements",
                  icon: Trophy,
                },
              ] as {
                key: "books" | "gallery" | "prizes";
                label: string;
                icon: React.ComponentType<{ size?: number }>;
              }[]
            ).map(({ key, label }) => (
              <button
                key={key}
                type="button"
                data-ocid={`zubeen.culturefactory.${key}.tab`}
                onClick={() => setCfTab(key)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                style={{
                  background:
                    cfTab === key
                      ? "rgba(212,175,55,0.2)"
                      : "rgba(255,255,255,0.04)",
                  color: cfTab === key ? "#D4AF37" : "#6B5B3A",
                  border:
                    cfTab === key
                      ? "1px solid rgba(212,175,55,0.4)"
                      : "1px solid transparent",
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Tab Content — Scrollable */}
          <div className="overflow-y-auto flex-1 px-6 py-5">
            {/* Books Tab */}
            {cfTab === "books" && (
              <div>
                <p className="text-xs mb-4" style={{ color: "#6B5B3A" }}>
                  Explore books about Zubeen Garg and Assamese music — available
                  to buy or rent.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {books.map((book, i) => (
                    <ZubeenBookCard key={book.id} book={book} index={i} />
                  ))}
                  {books.length === 0 && (
                    <div
                      className="col-span-3 text-center py-12 rounded-xl"
                      style={{
                        background: "rgba(212,175,55,0.04)",
                        border: "1px dashed rgba(212,175,55,0.2)",
                      }}
                    >
                      <BookOpen
                        size={36}
                        className="mx-auto mb-3"
                        style={{ color: "#3A3020" }}
                      />
                      <p style={{ color: "#5B4C2A" }}>
                        No books added yet. Admin can add books from the Admin
                        Panel.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Photo Gallery Tab */}
            {cfTab === "gallery" && (
              <div>
                <p className="text-xs mb-4" style={{ color: "#6B5B3A" }}>
                  A glimpse into the life and journey of the Golden Voice.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {photos.map((photo, i) => (
                    <ZubeenPhotoCard key={photo.id} photo={photo} index={i} />
                  ))}
                  {photos.length === 0 && (
                    <div
                      className="col-span-3 text-center py-12 rounded-xl"
                      style={{
                        background: "rgba(212,175,55,0.04)",
                        border: "1px dashed rgba(212,175,55,0.2)",
                      }}
                    >
                      <Image
                        size={36}
                        className="mx-auto mb-3"
                        style={{ color: "#3A3020" }}
                      />
                      <p style={{ color: "#5B4C2A" }}>
                        No photos added yet. Admin can add photos from the Admin
                        Panel.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Prizes & Achievements Tab */}
            {cfTab === "prizes" && (
              <div>
                <p className="text-xs mb-4" style={{ color: "#6B5B3A" }}>
                  A lifetime of excellence — celebrating Zubeen's legendary
                  accomplishments.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {achievements.map((ach, i) => (
                    <ZubeenAchievementCard
                      key={ach.id}
                      achievement={ach}
                      index={i}
                    />
                  ))}
                  {achievements.length === 0 && (
                    <div
                      className="col-span-2 text-center py-12 rounded-xl"
                      style={{
                        background: "rgba(212,175,55,0.04)",
                        border: "1px dashed rgba(212,175,55,0.2)",
                      }}
                    >
                      <Trophy
                        size={36}
                        className="mx-auto mb-3"
                        style={{ color: "#3A3020" }}
                      />
                      <p style={{ color: "#5B4C2A" }}>
                        No achievements added yet. Admin can add them from the
                        Admin Panel.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="pb-2" />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ZubeenBookCard({
  book,
  index,
}: {
  book: ZubeenBook;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.05 }}
      className="rounded-xl overflow-hidden border flex flex-col"
      style={{
        background: "linear-gradient(135deg, #1A1206 0%, #0F0B00 100%)",
        borderColor: "rgba(212,175,55,0.2)",
      }}
    >
      <div
        className="flex-shrink-0 flex items-center justify-center"
        style={{ background: "rgba(0,0,0,0.3)", height: 140 }}
      >
        <img
          src={book.coverImageUrl}
          alt={book.title}
          className="h-full w-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://placehold.co/200x280/1A1206/D4AF37?text=📖";
          }}
        />
      </div>
      <div className="p-3 flex flex-col flex-1">
        <h4
          className="font-bold text-xs leading-snug mb-1 line-clamp-2"
          style={{ color: "#F0E0A0" }}
        >
          {book.title}
        </h4>
        {book.author && (
          <p className="text-[10px] mb-2" style={{ color: "#6B5B3A" }}>
            by {book.author}
          </p>
        )}
        <div className="flex items-center gap-1.5 mb-3 flex-wrap">
          {book.priceBuy && (
            <span
              className="text-[10px] px-1.5 py-0.5 rounded-full"
              style={{
                background: "rgba(34,197,94,0.12)",
                color: "#4ADE80",
                border: "1px solid rgba(34,197,94,0.25)",
              }}
            >
              Buy: {book.priceBuy}
            </span>
          )}
          {book.priceRent && (
            <span
              className="text-[10px] px-1.5 py-0.5 rounded-full"
              style={{
                background: "rgba(212,175,55,0.1)",
                color: "#D4AF37",
                border: "1px solid rgba(212,175,55,0.25)",
              }}
            >
              Rent: {book.priceRent}
            </span>
          )}
        </div>
        <div className="flex gap-2 mt-auto">
          {book.buyLink && (
            <a
              href={book.buyLink}
              target="_blank"
              rel="noreferrer"
              data-ocid={`zubeen.book.buy.${index + 1}`}
              className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[10px] font-bold transition-all hover:opacity-80"
              style={{
                background: "rgba(34,197,94,0.15)",
                color: "#4ADE80",
                border: "1px solid rgba(34,197,94,0.3)",
              }}
            >
              <ShoppingCart size={10} /> Buy
            </a>
          )}
          {book.rentLink && (
            <a
              href={book.rentLink}
              target="_blank"
              rel="noreferrer"
              data-ocid={`zubeen.book.rent.${index + 1}`}
              className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[10px] font-bold transition-all hover:opacity-80"
              style={{
                background: "rgba(212,175,55,0.12)",
                color: "#D4AF37",
                border: "1px solid rgba(212,175,55,0.3)",
              }}
            >
              <BookOpen size={10} /> Rent
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function ZubeenPhotoCard({
  photo,
  index,
}: {
  photo: ZubeenPhoto;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2, delay: index * 0.04 }}
      className="rounded-xl overflow-hidden border group cursor-pointer"
      style={{ borderColor: "rgba(212,175,55,0.2)" }}
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={photo.url}
          alt={photo.caption}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://placehold.co/300x300/1A1206/D4AF37?text=📷+Zubeen";
          }}
        />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2"
          style={{
            background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
          }}
        >
          {photo.caption && (
            <p
              className="text-[10px] font-medium leading-tight"
              style={{ color: "#F0E0A0" }}
            >
              {photo.caption}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function ZubeenAchievementCard({
  achievement,
  index,
}: {
  achievement: ZubeenAchievement;
  index: number;
}) {
  const catColor =
    ACHIEVEMENT_CATEGORY_COLORS[achievement.category] ??
    ACHIEVEMENT_CATEGORY_COLORS.Other;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.05 }}
      className="rounded-xl p-4 border"
      style={{
        background: "linear-gradient(135deg, #1A1206 0%, #0F0B00 100%)",
        borderColor: catColor.border,
      }}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div
          className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold"
          style={{
            background: catColor.bg,
            color: catColor.text,
            border: `1px solid ${catColor.border}`,
          }}
        >
          <Star size={9} />
          {achievement.category}
        </div>
        <span
          className="text-[10px] font-mono px-1.5 py-0.5 rounded flex-shrink-0"
          style={{ background: "rgba(255,255,255,0.06)", color: "#6B5B3A" }}
        >
          {achievement.year}
        </span>
      </div>
      <h4 className="font-bold text-sm mb-1.5" style={{ color: "#F0E0A0" }}>
        {achievement.title}
      </h4>
      <p className="text-xs leading-relaxed" style={{ color: "#6B5B3A" }}>
        {achievement.description}
      </p>
    </motion.div>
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
  const [biographyOpen, setBiographyOpen] = useState(false);
  const [cultureFactoryOpen, setCultureFactoryOpen] = useState(false);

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
      className="min-h-screen relative"
      style={{ background: "#0B0E14", color: "#E8D5A0" }}
    >
      {/* ---- WATERMARK ---- */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <img
          src="/assets/generated/zubeen-garg-portrait.dim_600x700.jpg"
          alt=""
          style={{
            width: "65vw",
            maxWidth: 700,
            objectFit: "contain",
            opacity: 0.055,
            filter:
              "sepia(0.9) hue-rotate(5deg) saturate(1.4) brightness(0.85)",
            userSelect: "none",
            WebkitUserSelect: "none",
          }}
        />
      </div>

      {/* All page content sits above watermark */}
      <div className="relative" style={{ zIndex: 1 }}>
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
                Explore the vast catalogue of 40,000+ songs by the immortal
                voice of Assam. Click any song card to play it.
              </p>

              {/* Action Buttons Row */}
              <div className="mt-5 flex flex-wrap gap-3">
                {/* Biography Button */}
                <motion.button
                  type="button"
                  data-ocid="zubeen.biography.button"
                  onClick={() => setBiographyOpen(true)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full font-bold text-sm cursor-pointer"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(212,175,55,0.25), rgba(180,120,20,0.15))",
                    color: "#D4AF37",
                    border: "1px solid rgba(212,175,55,0.5)",
                    boxShadow:
                      "0 0 20px rgba(212,175,55,0.15), 0 4px 16px rgba(0,0,0,0.4)",
                  }}
                >
                  <BookOpen size={15} style={{ color: "#D4AF37" }} />
                  Zubeen Garg Biography
                </motion.button>

                {/* Culture Factory Button */}
                <motion.button
                  type="button"
                  data-ocid="zubeen.culturefactory.button"
                  onClick={() => setCultureFactoryOpen(true)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full font-bold text-sm cursor-pointer"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(212,175,55,0.15), rgba(180,120,20,0.08))",
                    color: "#B8953F",
                    border: "1px solid rgba(212,175,55,0.3)",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
                  }}
                >
                  <Star size={15} style={{ color: "#B8953F" }} />
                  Zubeen Culture Factory
                </motion.button>

                {/* Featured Movie Button */}
                <motion.button
                  type="button"
                  data-ocid="zubeen.movie.button"
                  onClick={() => setMovieModalOpen(true)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full font-bold text-sm cursor-pointer"
                  style={{
                    background:
                      "linear-gradient(135deg, #8B0000, #6B0000, #3A0000)",
                    color: "#FFD700",
                    border: "1px solid rgba(212,175,55,0.5)",
                    boxShadow:
                      "0 0 24px rgba(212,175,55,0.2), 0 4px 20px rgba(0,0,0,0.5)",
                  }}
                >
                  <Clapperboard size={15} style={{ color: "#D4AF37" }} />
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
                  mainSection === "movies"
                    ? "rgba(255,0,0,0.12)"
                    : "transparent",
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
                  <h2
                    className="font-bold text-lg"
                    style={{ color: "#D4AF37" }}
                  >
                    🎬 Zubeen Garg Movies
                  </h2>
                  <p className="text-xs" style={{ color: "#6B5B3A" }}>
                    Admin-curated movie collection from Zubeen Garg's
                    filmography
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

        <BiographyModal
          open={biographyOpen}
          onClose={() => setBiographyOpen(false)}
        />

        <CultureFactoryModal
          open={cultureFactoryOpen}
          onClose={() => setCultureFactoryOpen(false)}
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
    </div>
  );
}
