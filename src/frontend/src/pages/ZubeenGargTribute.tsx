import {
  ArrowLeft,
  BookOpen,
  Check,
  Clapperboard,
  Clock,
  Copy,
  Film,
  Heart,
  Image,
  Mail,
  MessageCircle,
  Mic2,
  Music,
  Music2,
  PlayCircle,
  Search,
  Send,
  Share2,
  ShoppingCart,
  Star,
  Trash2,
  Trophy,
  Video,
  X,
  Youtube,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useUserAuth } from "../contexts/UserAuthContext";
import {
  useAddSongComment,
  useDeleteSongComment,
  useGetAllSongs,
  useGetSongComments,
  useGetSongLikes,
  useLikeSongComment,
  useToggleSongLike,
} from "../hooks/useQueries";
import type { SongComment } from "../hooks/useQueries";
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

// ─── Constants ────────────────────────────────────────────────────────────────
const BG = "#0B1220";
const RED = "#FF6B6B";
const GOLD = "#D4AF37";
const MUTED = "#9ca3af";

// ─── Helpers ──────────────────────────────────────────────────────────────────
function isValidYouTubeId(id: string): boolean {
  return id.length > 3 && id !== "dQw4w9WgXcQ";
}

function ytThumb(id: string): string {
  return `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
}

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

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

// ─── Style/Language maps ──────────────────────────────────────────────────────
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

const STYLE_COLORS: Record<string, { bg: string; text: string }> = {
  bihu: { bg: "rgba(212,175,55,0.2)", text: GOLD },
  romantic: { bg: "rgba(236,72,153,0.18)", text: "#F472B6" },
  modern: { bg: "rgba(99,102,241,0.18)", text: "#A5B4FC" },
  folk: { bg: "rgba(34,197,94,0.15)", text: "#4ADE80" },
  devotional: { bg: "rgba(251,146,60,0.18)", text: "#FD9926" },
  patriotic: { bg: "rgba(239,68,68,0.18)", text: "#FCA5A5" },
  sad: { bg: "rgba(148,163,184,0.18)", text: "#94A3B8" },
  dance: { bg: "rgba(232,121,249,0.18)", text: "#E879F9" },
  classical: { bg: "rgba(212,175,55,0.12)", text: "#B8953F" },
  children: { bg: "rgba(52,211,153,0.18)", text: "#34D399" },
};

const LANG_COLORS: Record<string, { bg: string; text: string }> = {
  assamese: { bg: "rgba(212,175,55,0.12)", text: GOLD },
  hindi: { bg: "rgba(99,102,241,0.15)", text: "#A5B4FC" },
  bengali: { bg: "rgba(236,72,153,0.12)", text: "#F472B6" },
  bodo: { bg: "rgba(34,197,94,0.12)", text: "#4ADE80" },
  nepali: { bg: "rgba(251,146,60,0.12)", text: "#FD9926" },
  mixed: { bg: "rgba(148,163,184,0.12)", text: "#94A3B8" },
};

const ACHIEVEMENT_COLORS: Record<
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
    text: GOLD,
    border: "rgba(212,175,55,0.4)",
  },
  Other: {
    bg: "rgba(148,163,184,0.15)",
    text: "#94A3B8",
    border: "rgba(148,163,184,0.3)",
  },
};

// ─── IOS-style Pill Button ────────────────────────────────────────────────────
function PillBtn({
  children,
  onClick,
  ocid,
  active,
  color = GOLD,
  dimmed = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  ocid?: string;
  active?: boolean;
  color?: string;
  dimmed?: boolean;
}) {
  return (
    <button
      type="button"
      data-ocid={ocid}
      onClick={onClick}
      className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap"
      style={{
        background: active
          ? `linear-gradient(135deg, ${color}30, ${color}18)`
          : dimmed
            ? "rgba(255,255,255,0.05)"
            : "rgba(255,255,255,0.08)",
        color: active ? color : dimmed ? MUTED : "#d1d5db",
        border: active
          ? `1.5px solid ${color}60`
          : "1.5px solid rgba(255,255,255,0.1)",
        boxShadow: active ? `0 0 18px ${color}25` : "none",
      }}
    >
      {children}
    </button>
  );
}

// ─── Lyrics Popup ─────────────────────────────────────────────────────────────
function LyricsPopup({ song, onClose }: { song: Song; onClose: () => void }) {
  const lyrics = (song as Song & { lyrics?: string }).lyrics;
  return (
    <AnimatePresence>
      <motion.div
        key="lyrics-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4"
        style={{
          background: "rgba(5,8,18,0.97)",
          backdropFilter: "blur(24px)",
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: "spring", damping: 22 }}
          className="relative w-full max-w-xl rounded-2xl overflow-hidden"
          style={{
            background: "rgba(10,14,30,0.97)",
            backdropFilter: "blur(16px)",
            border: `1px solid ${GOLD}4d`,
            boxShadow: `0 32px 80px rgba(0,0,0,0.9), 0 0 60px ${GOLD}15`,
            maxHeight: "80vh",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-6 py-4"
            style={{ borderBottom: `1px solid ${GOLD}22` }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-10 h-10 flex-shrink-0 flex items-center justify-center"
                style={{
                  background:
                    STYLE_COLORS[song.style]?.bg ?? STYLE_COLORS.bihu.bg,
                  borderRadius: 2,
                }}
              >
                <Music2
                  size={18}
                  style={{ color: STYLE_COLORS[song.style]?.text ?? GOLD }}
                />
              </div>
              <div className="min-w-0">
                <p
                  className="font-bold text-sm truncate"
                  style={{ color: "#f9fafb" }}
                >
                  {song.title}
                </p>
                <p className="text-xs truncate" style={{ color: MUTED }}>
                  {song.album}
                </p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close lyrics"
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors hover:bg-white/10"
              style={{ color: MUTED }}
            >
              <X size={16} />
            </button>
          </div>
          {/* Lyrics body */}
          <div
            className="overflow-y-auto px-6 py-6"
            style={{ maxHeight: "60vh" }}
          >
            {lyrics ? (
              <p
                className="leading-loose whitespace-pre-wrap"
                style={{
                  fontFamily: "'Noto Serif', 'Bensen', Georgia, serif",
                  fontSize: 22,
                  color: "#f9fafb",
                  lineHeight: 1.9,
                  textAlign: "center",
                }}
              >
                {lyrics}
              </p>
            ) : (
              <div className="text-center py-8">
                <Music
                  size={40}
                  className="mx-auto mb-4"
                  style={{ color: `${GOLD}50` }}
                />
                <p
                  className="text-base font-medium mb-2"
                  style={{ color: GOLD }}
                >
                  Lyrics Coming Soon
                </p>
                <p className="text-sm" style={{ color: MUTED }}>
                  Assamese lyrics will be added by admin.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Share Menu ───────────────────────────────────────────────────────────────
function ShareMenu({
  songId,
  title,
  onClose,
}: { songId: string; title: string; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const url = `${window.location.origin}/zubeen-garg?song=${songId}`;

  const doShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: `${title} — Zubeen Garg`, url });
        onClose();
        return;
      } catch {
        /* fallback */
      }
    }
  };

  const copy = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(onClose, 1200);
    });
  };

  const shareLinks = [
    {
      label: "WhatsApp",
      color: "#25D366",
      href: `https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`,
    },
    {
      label: "Telegram",
      color: "#2CA5E0",
      href: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
    },
    {
      label: "Twitter / X",
      color: "#1DA1F2",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${title} — Zubeen Garg`)}&url=${encodeURIComponent(url)}`,
    },
    {
      label: "Email",
      color: "#A855F7",
      href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className="absolute bottom-full right-0 mb-2 w-52 rounded-2xl overflow-hidden z-50"
      style={{
        background: "rgba(10,14,30,0.98)",
        backdropFilter: "blur(20px)",
        border: `1px solid ${GOLD}33`,
        boxShadow: "0 16px 48px rgba(0,0,0,0.7)",
      }}
    >
      {"share" in navigator && (
        <button
          type="button"
          onClick={doShare}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-white/5 transition-colors"
          style={{
            color: "#f9fafb",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <Share2 size={15} style={{ color: RED }} /> Share via System
        </button>
      )}
      {shareLinks.map(({ label, color, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          onClick={onClose}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-white/5 transition-colors"
          style={{
            color: "#d1d5db",
            borderBottom: "1px solid rgba(255,255,255,0.04)",
          }}
        >
          <span
            className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold"
            style={{ background: color }}
          >
            ●
          </span>
          {label}
        </a>
      ))}
      <button
        type="button"
        onClick={copy}
        className="w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-white/5 transition-colors"
        style={{ color: copied ? "#4ADE80" : "#d1d5db" }}
      >
        {copied ? <Check size={15} /> : <Copy size={15} />}
        {copied ? "Copied!" : "Copy Link"}
      </button>
    </motion.div>
  );
}

// ─── Comment Popup ────────────────────────────────────────────────────────────
function CommentPopup({ song, onClose }: { song: Song; onClose: () => void }) {
  const songId = song.id.toString();
  const { currentUser, isLoggedIn } = useUserAuth();
  const { data: comments = [] } = useGetSongComments(songId);
  const addComment = useAddSongComment();
  const deleteComment = useDeleteSongComment();
  const likeComment = useLikeSongComment();

  const [text, setText] = useState("");
  const [replyTo, setReplyTo] = useState<SongComment | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (replyTo && inputRef.current) inputRef.current.focus();
  }, [replyTo]);

  const topLevel = comments.filter((c) => !c.parentId);
  const replies = (parentId: string) =>
    comments.filter((c) => c.parentId === parentId);

  const submit = () => {
    if (!text.trim() || !isLoggedIn || !currentUser) return;
    addComment.mutate({
      songId,
      userId: currentUser.userId,
      userName: currentUser.name,
      text: text.trim(),
      parentId: replyTo?.id,
    });
    setText("");
    setReplyTo(null);
  };

  const CommentRow = ({
    comment,
    indent,
  }: { comment: SongComment; indent?: boolean }) => {
    const isOwn = currentUser?.userId === comment.userId;
    const liked = currentUser
      ? comment.likes.includes(currentUser.userId)
      : false;
    return (
      <div className={`flex gap-3 ${indent ? "ml-8 mt-2" : "mt-4"}`}>
        <div
          className="w-7 h-7 flex-shrink-0 flex items-center justify-center text-xs font-bold rounded-sm"
          style={{ background: `${GOLD}20`, color: GOLD, borderRadius: 2 }}
        >
          {comment.userName.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="text-xs font-semibold"
              style={{ color: "#f9fafb" }}
            >
              {comment.userName}
            </span>
            <span className="text-[10px]" style={{ color: MUTED }}>
              {timeAgo(comment.timestamp)}
            </span>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "#d1d5db" }}>
            {comment.text}
          </p>
          <div className="flex items-center gap-3 mt-1.5">
            <button
              type="button"
              onClick={() =>
                isLoggedIn &&
                currentUser &&
                likeComment.mutate({
                  songId,
                  commentId: comment.id,
                  userId: currentUser.userId,
                })
              }
              className="flex items-center gap-1 text-[11px] transition-colors"
              style={{ color: liked ? RED : MUTED }}
            >
              <Heart size={11} fill={liked ? RED : "none"} />{" "}
              {comment.likes.length > 0 ? comment.likes.length : ""}
            </button>
            {!indent && isLoggedIn && (
              <button
                type="button"
                onClick={() => setReplyTo(comment)}
                className="text-[11px] transition-colors hover:text-white"
                style={{ color: MUTED }}
              >
                Reply
              </button>
            )}
            {isOwn && (
              <button
                type="button"
                onClick={() =>
                  deleteComment.mutate({ songId, commentId: comment.id })
                }
                className="transition-colors hover:text-red-400"
                style={{ color: MUTED }}
              >
                <Trash2 size={11} />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <AnimatePresence>
      <motion.div
        key="comment-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center sm:p-4"
        style={{ background: "rgba(5,8,18,0.9)", backdropFilter: "blur(8px)" }}
        onClick={onClose}
      >
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 60, opacity: 0 }}
          transition={{ type: "spring", damping: 24 }}
          className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl overflow-hidden flex flex-col"
          style={{
            background: "rgba(10,14,30,0.98)",
            backdropFilter: "blur(20px)",
            border: `1px solid ${GOLD}33`,
            maxHeight: "80vh",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-5 py-4"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
          >
            <div className="flex items-center gap-2">
              <MessageCircle size={16} style={{ color: RED }} />
              <span className="font-bold text-sm" style={{ color: "#f9fafb" }}>
                Comments
              </span>
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{ background: "rgba(255,255,255,0.08)", color: MUTED }}
              >
                {topLevel.length}
              </span>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/10"
              style={{ color: MUTED }}
            >
              <X size={14} />
            </button>
          </div>

          {/* Comments scroll */}
          <div className="overflow-y-auto flex-1 px-5 pb-4">
            {topLevel.length === 0 && (
              <div className="text-center py-10">
                <MessageCircle
                  size={32}
                  className="mx-auto mb-3"
                  style={{ color: `${GOLD}30` }}
                />
                <p className="text-sm" style={{ color: MUTED }}>
                  Be the first to comment!
                </p>
              </div>
            )}
            {topLevel.map((c) => (
              <div key={c.id}>
                <CommentRow comment={c} />
                {replies(c.id).map((r) => (
                  <CommentRow key={r.id} comment={r} indent />
                ))}
              </div>
            ))}
          </div>

          {/* Input area */}
          <div
            className="px-5 pb-5 pt-3"
            style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
          >
            {replyTo && (
              <div
                className="flex items-center justify-between mb-2 px-3 py-1.5 rounded-lg"
                style={{ background: "rgba(255,255,255,0.05)" }}
              >
                <span className="text-xs" style={{ color: MUTED }}>
                  Replying to{" "}
                  <span style={{ color: GOLD }}>{replyTo.userName}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setReplyTo(null)}
                  style={{ color: MUTED }}
                >
                  <X size={12} />
                </button>
              </div>
            )}
            {isLoggedIn ? (
              <div className="flex gap-3 items-end">
                <textarea
                  ref={inputRef}
                  rows={2}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      submit();
                    }
                  }}
                  placeholder="Write a comment..."
                  className="flex-1 resize-none rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#f9fafb",
                  }}
                  data-ocid="zubeen.comment.input"
                />
                <button
                  type="button"
                  onClick={submit}
                  disabled={!text.trim()}
                  data-ocid="zubeen.comment.submit"
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                  style={{
                    background: text.trim() ? RED : "rgba(255,255,255,0.06)",
                    color: text.trim() ? "#fff" : MUTED,
                  }}
                >
                  <Send size={16} />
                </button>
              </div>
            ) : (
              <p className="text-center text-sm py-2" style={{ color: MUTED }}>
                <span style={{ color: RED }}>Log in</span> to leave a comment
              </p>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Apple Music Song Card ────────────────────────────────────────────────────
function SongCard({
  song,
  index,
  onClick,
}: { song: Song; index: number; onClick: () => void }) {
  const prefersReduced = useReducedMotion();
  const songId = song.id.toString();
  const { currentUser, isLoggedIn } = useUserAuth();
  const { data: likes = [] } = useGetSongLikes(songId);
  const toggleLike = useToggleSongLike();

  const [showComments, setShowComments] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [loginToast, setLoginToast] = useState(false);

  const isLiked = currentUser ? likes.includes(currentUser.userId) : false;
  const hasVideo = isValidYouTubeId(song.youtubeId);
  const _styleC = STYLE_COLORS[song.style] ?? STYLE_COLORS.bihu;
  const langC = LANG_COLORS[song.language] ?? LANG_COLORS.assamese;

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isLoggedIn || !currentUser) {
      setLoginToast(true);
      setTimeout(() => setLoginToast(false), 2500);
      return;
    }
    toggleLike.mutate({ songId, userId: currentUser.userId });
  };

  return (
    <>
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.5) }}
        data-ocid={`zubeen.songs.card.${index + 1}`}
        className="group relative flex flex-col overflow-visible"
      >
        {/* Album Art — square, 0 border-radius (box-view) */}
        <button
          type="button"
          className="relative overflow-hidden cursor-pointer w-full text-left"
          style={{
            borderRadius: 2,
            aspectRatio: "1/1",
            display: "block",
            padding: 0,
            background: "transparent",
            border: "none",
          }}
          onClick={onClick}
        >
          <img
            src={
              hasVideo
                ? ytThumb(song.youtubeId)
                : "https://placehold.co/400x400/0d1a35/D4AF37?text=♪"
            }
            alt={song.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                `https://placehold.co/400x400/0d1a35/${GOLD.replace("#", "")}?text=♪`;
            }}
          />
          {/* Gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(5,8,18,0.92) 0%, rgba(5,8,18,0.3) 45%, transparent 70%)",
            }}
          />
          {/* Duration badge top-right */}
          <div
            className="absolute top-2 right-2 px-1.5 py-0.5 rounded text-[10px] font-medium flex items-center gap-1"
            style={{
              background: "rgba(5,8,18,0.75)",
              backdropFilter: "blur(6px)",
              color: MUTED,
              borderRadius: 2,
            }}
          >
            <Clock size={9} /> {song.duration}
          </div>
          {/* Video badge */}
          {hasVideo && (
            <div
              className="absolute top-2 left-2 px-1.5 py-0.5 text-[10px] font-medium flex items-center gap-1"
              style={{
                background: "rgba(255,0,0,0.75)",
                borderRadius: 2,
                color: "#fff",
              }}
            >
              <Youtube size={9} />
            </div>
          )}
          {/* Play button on hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div
              className="w-12 h-12 flex items-center justify-center"
              style={{
                background: "rgba(255,255,255,0.15)",
                backdropFilter: "blur(8px)",
                borderRadius: 2,
              }}
            >
              <PlayCircle size={24} style={{ color: "#fff" }} />
            </div>
          </div>
          {/* Bottom text overlay */}
          <div className="absolute bottom-0 left-0 right-0 px-3 pb-3">
            <p
              className="text-sm font-bold leading-tight line-clamp-2"
              style={{
                color: "#f9fafb",
                textShadow: "0 1px 4px rgba(0,0,0,0.8)",
              }}
            >
              {song.title}
            </p>
            <p
              className="text-xs mt-0.5 line-clamp-1"
              style={{ color: RED, textShadow: "0 1px 4px rgba(0,0,0,0.8)" }}
            >
              {STYLE_LABELS[song.style] ?? song.style}
              {song.movie ? ` | ${song.movie}` : ""}
            </p>
          </div>
        </button>

        {/* Metadata row below card */}
        <div className="mt-2 px-0.5">
          <div className="flex items-center gap-1.5 flex-wrap mb-1">
            <span
              className="text-[10px] px-1.5 py-0.5"
              style={{
                background: langC.bg,
                color: langC.text,
                borderRadius: 2,
              }}
            >
              {song.language.charAt(0).toUpperCase() + song.language.slice(1)}
            </span>
            <span className="text-[10px]" style={{ color: MUTED }}>
              {song.year.toString()}
            </span>
            <span className="text-[10px] truncate" style={{ color: MUTED }}>
              {song.album}
            </span>
          </div>

          {/* Action bar */}
          <div className="flex items-center gap-0.5 mt-1.5 relative">
            {/* Like */}
            <button
              type="button"
              data-ocid={`zubeen.song.like.${index + 1}`}
              onClick={handleLike}
              className="flex items-center gap-1 px-2 py-1.5 rounded transition-colors hover:bg-white/5"
              style={{ color: isLiked ? RED : MUTED }}
              aria-label="Like song"
            >
              <Heart
                size={14}
                fill={isLiked ? RED : "none"}
                strokeWidth={isLiked ? 0 : 1.5}
              />
              {likes.length > 0 && (
                <span className="text-[11px]">{likes.length}</span>
              )}
            </button>

            {/* Comment */}
            <button
              type="button"
              data-ocid={`zubeen.song.comment.${index + 1}`}
              onClick={(e) => {
                e.stopPropagation();
                setShowComments(true);
              }}
              className="flex items-center gap-1 px-2 py-1.5 rounded transition-colors hover:bg-white/5"
              style={{ color: MUTED }}
              aria-label="Comments"
            >
              <MessageCircle size={14} strokeWidth={1.5} />
            </button>

            {/* Lyrics */}
            <button
              type="button"
              data-ocid={`zubeen.song.lyrics.${index + 1}`}
              onClick={(e) => {
                e.stopPropagation();
                setShowLyrics(true);
              }}
              className="flex items-center gap-1 px-2 py-1.5 rounded transition-colors hover:bg-white/5 text-[11px]"
              style={{ color: MUTED }}
              aria-label="View lyrics"
            >
              <Music2 size={13} strokeWidth={1.5} />
            </button>

            {/* Share */}
            <div className="relative ml-auto">
              <button
                type="button"
                data-ocid={`zubeen.song.share.${index + 1}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setShowShare((s) => !s);
                }}
                className="flex items-center gap-1 px-2 py-1.5 rounded transition-colors hover:bg-white/5"
                style={{ color: MUTED }}
                aria-label="Share song"
              >
                <Share2 size={14} strokeWidth={1.5} />
              </button>
              <AnimatePresence>
                {showShare && (
                  <ShareMenu
                    songId={song.id.toString()}
                    title={song.title}
                    onClose={() => setShowShare(false)}
                  />
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Login toast */}
          <AnimatePresence>
            {loginToast && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute left-0 right-0 -top-9 flex items-center justify-center"
                style={{ zIndex: 10 }}
              >
                <span
                  className="px-3 py-1.5 rounded-full text-xs font-medium"
                  style={{
                    background: "rgba(255,107,107,0.15)",
                    border: `1px solid ${RED}40`,
                    color: RED,
                  }}
                >
                  Login to like songs
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Popups */}
      {showComments && (
        <CommentPopup song={song} onClose={() => setShowComments(false)} />
      )}
      {showLyrics && (
        <LyricsPopup song={song} onClose={() => setShowLyrics(false)} />
      )}
    </>
  );
}

// ─── Song Detail Popup (YouTube player) ───────────────────────────────────────
function SongDetailPopup({
  song,
  open,
  onClose,
}: { song: Song | null; open: boolean; onClose: () => void }) {
  if (!song) return null;
  const hasVideo = isValidYouTubeId(song.youtubeId);
  const styleC = STYLE_COLORS[song.style] ?? STYLE_COLORS.bihu;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="song-detail-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[150] flex items-center justify-center p-4"
          style={{
            background: "rgba(5,8,18,0.92)",
            backdropFilter: "blur(16px)",
          }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 10 }}
            transition={{ type: "spring", damping: 24 }}
            className="relative w-full max-w-2xl rounded-2xl overflow-hidden"
            style={{
              background: "rgba(10,14,30,0.98)",
              backdropFilter: "blur(20px)",
              border: `1px solid ${GOLD}4d`,
              boxShadow: "0 32px 80px rgba(0,0,0,0.9)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Red accent line top */}
            <div
              className="h-0.5 w-full"
              style={{
                background: `linear-gradient(90deg, transparent, ${RED}, transparent)`,
              }}
            />

            {/* Header */}
            <div
              className="flex items-start gap-4 px-6 pt-5 pb-4"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div
                className="w-12 h-12 flex-shrink-0 flex items-center justify-center"
                style={{ background: styleC.bg, borderRadius: 2 }}
              >
                <Music2 size={22} style={{ color: styleC.text }} />
              </div>
              <div className="flex-1 min-w-0">
                <h2
                  className="font-bold text-lg leading-tight"
                  style={{ color: "#f9fafb" }}
                >
                  {song.title}
                </h2>
                <p className="text-sm mt-0.5" style={{ color: MUTED }}>
                  {song.album}
                  {song.movie ? ` • ${song.movie}` : ""}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  <span
                    className="text-[11px] px-2 py-0.5"
                    style={{
                      background: styleC.bg,
                      color: styleC.text,
                      borderRadius: 2,
                    }}
                  >
                    {STYLE_LABELS[song.style] ?? song.style}
                  </span>
                  <span
                    className="text-[11px] px-2 py-0.5"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      color: MUTED,
                      borderRadius: 2,
                    }}
                  >
                    {song.year.toString()}
                  </span>
                  <span
                    className="text-[11px] px-2 py-0.5 flex items-center gap-1"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      color: MUTED,
                      borderRadius: 2,
                    }}
                  >
                    <Clock size={10} /> {song.duration}
                  </span>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 flex-shrink-0"
                style={{ color: MUTED }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Video */}
            <div className="px-6 pb-6 pt-4">
              {hasVideo ? (
                <>
                  <div
                    className="relative overflow-hidden"
                    style={{
                      paddingBottom: "56.25%",
                      background: "#000",
                      borderRadius: 2,
                    }}
                  >
                    <iframe
                      src={`https://www.youtube.com/embed/${song.youtubeId}?autoplay=1&rel=0`}
                      title={song.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        border: "none",
                      }}
                    />
                  </div>
                  <a
                    href={`https://www.youtube.com/watch?v=${song.youtubeId}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 text-xs flex items-center gap-1.5 hover:underline"
                    style={{ color: RED }}
                  >
                    <Youtube size={12} /> Watch on YouTube
                  </a>
                </>
              ) : (
                <div
                  className="flex flex-col items-center justify-center py-12 rounded"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: `1px dashed ${GOLD}33`,
                  }}
                >
                  <Music
                    size={36}
                    className="mb-3"
                    style={{ color: `${GOLD}40` }}
                  />
                  <p className="text-sm font-medium" style={{ color: GOLD }}>
                    Preview not available
                  </p>
                  <p className="text-xs mt-1" style={{ color: MUTED }}>
                    Admin can add YouTube ID from Admin Panel
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Skeleton Card ────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="flex flex-col animate-pulse">
      <div
        className="w-full aspect-square"
        style={{ background: "rgba(255,255,255,0.06)", borderRadius: 2 }}
      />
      <div
        className="mt-2 h-3 rounded w-3/4"
        style={{ background: "rgba(255,255,255,0.06)" }}
      />
      <div
        className="mt-1.5 h-2.5 rounded w-1/2"
        style={{ background: "rgba(255,255,255,0.04)" }}
      />
    </div>
  );
}

// ─── Movie Card ───────────────────────────────────────────────────────────────
function MovieCard({
  movie,
  onClick,
  index,
}: { movie: MovieItem; onClick: () => void; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.06, 0.4) }}
      data-ocid={`zubeen.movies.card.${index + 1}`}
      onClick={onClick}
      className="group cursor-pointer flex flex-col overflow-hidden"
      style={{ borderRadius: 2 }}
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
        <img
          src={`https://img.youtube.com/vi/${movie.youtubeId}/mqdefault.jpg`}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://placehold.co/320x180/0d1a35/D4AF37?text=🎬";
          }}
        />
        <div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <PlayCircle size={32} style={{ color: "#fff" }} />
        </div>
      </div>
      <div className="mt-2">
        <p
          className="text-sm font-semibold line-clamp-2"
          style={{ color: "#f9fafb" }}
        >
          {movie.title}
        </p>
        {movie.description && (
          <p className="text-xs mt-0.5 line-clamp-1" style={{ color: MUTED }}>
            {movie.description}
          </p>
        )}
      </div>
    </motion.div>
  );
}

function MoviePlayerDialog({
  movie,
  onClose,
}: { movie: MovieItem | null; onClose: () => void }) {
  if (!movie) return null;
  return (
    <AnimatePresence>
      <motion.div
        key="movie-player-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[150] flex items-center justify-center p-4"
        style={{
          background: "rgba(5,8,18,0.95)",
          backdropFilter: "blur(16px)",
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.96, opacity: 0 }}
          className="w-full max-w-3xl rounded-2xl overflow-hidden"
          style={{
            background: "rgba(10,14,30,0.98)",
            border: `1px solid ${GOLD}4d`,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className="flex items-center justify-between px-6 py-4"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
          >
            <div className="flex items-center gap-3">
              <Film size={16} style={{ color: GOLD }} />
              <span className="font-bold text-sm" style={{ color: "#f9fafb" }}>
                {movie.title}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10"
              style={{ color: MUTED }}
            >
              <X size={15} />
            </button>
          </div>
          <div className="p-6">
            <div
              className="relative overflow-hidden"
              style={{
                paddingBottom: "56.25%",
                background: "#000",
                borderRadius: 2,
              }}
            >
              <iframe
                src={`https://www.youtube.com/embed/${movie.youtubeId}?autoplay=1&rel=0`}
                title={movie.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  border: "none",
                }}
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function FeaturedMovieModal({
  open,
  onClose,
}: { open: boolean; onClose: () => void }) {
  const movieId = (() => {
    try {
      return localStorage.getItem("zubeenFeaturedMovie") || "";
    } catch {
      return "";
    }
  })();
  if (!open) return null;
  return (
    <AnimatePresence>
      <motion.div
        key="featured-movie-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[150] flex items-center justify-center p-4"
        style={{
          background: "rgba(5,8,18,0.95)",
          backdropFilter: "blur(16px)",
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.96, opacity: 0 }}
          className="w-full max-w-3xl rounded-2xl overflow-hidden"
          style={{
            background: "rgba(10,14,30,0.98)",
            border: `1px solid ${GOLD}4d`,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className="flex items-center justify-between px-6 py-4"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
          >
            <div className="flex items-center gap-3">
              <Clapperboard size={16} style={{ color: GOLD }} />
              <span className="font-bold text-sm" style={{ color: "#f9fafb" }}>
                Zubeen Garg — Featured Movie
              </span>
            </div>
            <button
              type="button"
              data-ocid="zubeen.movie.close_button"
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10"
              style={{ color: MUTED }}
            >
              <X size={15} />
            </button>
          </div>
          <div className="p-6">
            {isValidYouTubeId(movieId) ? (
              <div
                className="relative overflow-hidden"
                style={{
                  paddingBottom: "56.25%",
                  background: "#000",
                  borderRadius: 2,
                }}
              >
                <iframe
                  src={`https://www.youtube.com/embed/${movieId}?autoplay=1&rel=0`}
                  title="Zubeen Garg Featured Movie"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    border: "none",
                  }}
                />
              </div>
            ) : (
              <div
                className="flex flex-col items-center justify-center py-14 rounded"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: `1px dashed ${GOLD}33`,
                }}
              >
                <Clapperboard
                  size={40}
                  className="mb-4"
                  style={{ color: `${GOLD}40` }}
                />
                <p className="font-medium" style={{ color: GOLD }}>
                  No Featured Movie Yet
                </p>
                <p className="text-sm mt-1" style={{ color: MUTED }}>
                  Admin can set one from Admin Panel → Songs
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Biography Modal ──────────────────────────────────────────────────────────
function BiographyModal({
  open,
  onClose,
}: { open: boolean; onClose: () => void }) {
  const heroTitle = (() => {
    try {
      return localStorage.getItem("zubeenBioTitle") || "Heartthrob Zubeen Garg";
    } catch {
      return "Heartthrob Zubeen Garg";
    }
  })();
  const heroSub = (() => {
    try {
      return (
        localStorage.getItem("zubeenBioSubtitle") || "Fully Life Achievement"
      );
    } catch {
      return "Fully Life Achievement";
    }
  })();
  if (!open) return null;
  return (
    <AnimatePresence>
      <motion.div
        key="bio-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[150] flex items-center justify-center p-4"
        style={{
          background: "rgba(5,8,18,0.95)",
          backdropFilter: "blur(16px)",
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.96, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.96, opacity: 0 }}
          transition={{ type: "spring", damping: 24 }}
          className="relative w-full max-w-2xl rounded-2xl overflow-hidden flex flex-col"
          style={{
            background: "rgba(10,14,30,0.97)",
            backdropFilter: "blur(20px)",
            border: `1px solid ${GOLD}4d`,
            boxShadow: "0 32px 80px rgba(0,0,0,0.9)",
            maxHeight: "88vh",
          }}
          onClick={(e) => e.stopPropagation()}
          data-ocid="zubeen.biography.dialog"
        >
          {/* Watermark */}
          <div
            aria-hidden
            className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
          >
            <img
              src="/assets/generated/zubeen-garg-portrait.dim_600x700.jpg"
              alt=""
              style={{
                width: "60%",
                opacity: 0.04,
                filter: "sepia(1) brightness(0.8)",
                userSelect: "none",
              }}
            />
          </div>
          {/* Red accent line */}
          <div
            className="h-0.5 flex-shrink-0"
            style={{
              background: `linear-gradient(90deg, transparent, ${RED}, transparent)`,
            }}
          />
          {/* Header */}
          <div
            className="flex items-center justify-between px-6 py-5 flex-shrink-0 relative z-10"
            style={{ borderBottom: `1px solid ${GOLD}22` }}
          >
            <div>
              <h2
                className="text-2xl font-bold"
                style={{
                  background: `linear-gradient(135deg, ${GOLD}, #F0E0A0, #B8860B)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {heroTitle}
              </h2>
              <p className="text-sm mt-1" style={{ color: "#B8953F" }}>
                ✨ {heroSub}
              </p>
            </div>
            <button
              type="button"
              data-ocid="zubeen.biography.close.button"
              onClick={onClose}
              className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/10"
              style={{ color: MUTED }}
            >
              <X size={16} />
            </button>
          </div>
          {/* Content */}
          <div className="overflow-y-auto flex-1 px-6 py-5 relative z-10 space-y-5">
            {[
              {
                title: "Early Life",
                content:
                  "Zubeen Garg was born on 17 June 1971 in Baihata Chariali, Kamrup district, Assam, India. From a very young age, he showed an extraordinary passion for music. His father, Hemanta Garg, nurtured Zubeen's talent from childhood amid the lush heartland of Assam.",
              },
              {
                title: "Music Career",
                content:
                  "Beginning his professional journey in the late 1980s, Zubeen recorded over 40,000+ songs across Assamese, Hindi, Bengali, Bodo, Nepali, Mising, Karbi, and more — making him one of the most prolific singers in India's history. He has collaborated with A.R. Rahman, Shankar-Ehsaan-Loy, and Pritam.",
              },
              {
                title: "Bollywood Journey",
                content:
                  "Zubeen's iconic voice graced hit films including Dil Dosti Etc (2007), Gangster (2006), and Life in a Metro (2007). He was nominated for the National Film Award for Best Playback Singer for the Assamese film Daman (2001).",
              },
              { title: "Awards & Honours", content: "" },
              {
                title: "Personal Life & Legacy",
                content:
                  "Beyond music, Zubeen Garg is known for deep love for Assam — helping flood victims, orphans, and promoting Assamese culture globally. He is also a trained actor. His legacy lives in the hearts of millions across North-East India.",
              },
            ].map(({ title, content }) => (
              <section key={title}>
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="w-1 h-4 flex-shrink-0"
                    style={{ background: GOLD, borderRadius: 1 }}
                  />
                  <h3 className="font-bold text-sm" style={{ color: GOLD }}>
                    {title}
                  </h3>
                </div>
                {title === "Awards & Honours" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      "🏆 Sangeet Natak Akademi Award (2019)",
                      "🎖️ Filmfare Award East — Best Singer",
                      "🌟 National Film Award Nomination",
                      "🏅 Boro Academy Award (2015)",
                      "🎵 Voice of North-East India",
                      "💫 Assam Ratna Honour",
                    ].map((a) => (
                      <div
                        key={a}
                        className="flex items-center gap-2 px-3 py-2"
                        style={{
                          background: "rgba(212,175,55,0.07)",
                          border: `1px solid ${GOLD}22`,
                          borderRadius: 2,
                        }}
                      >
                        <span className="text-xs" style={{ color: "#C8B890" }}>
                          {a}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "#C8B890" }}
                  >
                    {content}
                  </p>
                )}
                <div
                  className="mt-4 h-px"
                  style={{ background: `${GOLD}18` }}
                />
              </section>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Culture Factory Modal ────────────────────────────────────────────────────
function CultureFactoryModal({
  open,
  onClose,
}: { open: boolean; onClose: () => void }) {
  const books = useMemo(() => getZubeenBooks(), []);
  const photos = useMemo(() => getZubeenPhotos(), []);
  const achievements = useMemo(() => getZubeenAchievements(), []);
  const [tab, setTab] = useState<"books" | "gallery" | "prizes">("books");
  if (!open) return null;

  const tabs = [
    { key: "books" as const, label: "📚 Books", icon: BookOpen },
    { key: "gallery" as const, label: "📸 Gallery", icon: Image },
    { key: "prizes" as const, label: "🏆 Prizes", icon: Trophy },
  ];

  return (
    <AnimatePresence>
      <motion.div
        key="cf-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[150] flex items-center justify-center p-4"
        style={{
          background: "rgba(5,8,18,0.95)",
          backdropFilter: "blur(16px)",
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.96, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.96, opacity: 0 }}
          transition={{ type: "spring", damping: 24 }}
          className="relative w-full max-w-3xl rounded-2xl overflow-hidden flex flex-col"
          style={{
            background: "rgba(10,14,30,0.97)",
            backdropFilter: "blur(20px)",
            border: `1px solid ${GOLD}4d`,
            maxHeight: "88vh",
          }}
          onClick={(e) => e.stopPropagation()}
          data-ocid="zubeen.culturefactory.dialog"
        >
          <div
            aria-hidden
            className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
          >
            <img
              src="/assets/generated/zubeen-garg-portrait.dim_600x700.jpg"
              alt=""
              style={{
                width: "55%",
                opacity: 0.035,
                filter: "sepia(1) brightness(0.8)",
                userSelect: "none",
              }}
            />
          </div>
          <div
            className="h-0.5 flex-shrink-0"
            style={{
              background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
            }}
          />
          {/* Header */}
          <div
            className="flex items-center justify-between px-6 py-5 flex-shrink-0 relative z-10"
            style={{ borderBottom: `1px solid ${GOLD}22` }}
          >
            <div>
              <h2
                className="text-2xl font-bold"
                style={{
                  background: `linear-gradient(135deg, ${GOLD}, #F0E0A0, #B8860B)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Zubeen Culture Factory
              </h2>
              <p className="text-xs mt-1" style={{ color: MUTED }}>
                Books · Photo Gallery · Prizes & Achievements
              </p>
            </div>
            <button
              type="button"
              data-ocid="zubeen.culturefactory.close.button"
              onClick={onClose}
              className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/10"
              style={{ color: MUTED }}
            >
              <X size={16} />
            </button>
          </div>
          {/* Tabs */}
          <div
            className="flex items-center gap-1 px-6 py-3 flex-shrink-0 relative z-10"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
          >
            {tabs.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                data-ocid={`zubeen.culturefactory.${key}.tab`}
                onClick={() => setTab(key)}
                className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
                style={{
                  background:
                    tab === key ? `${GOLD}20` : "rgba(255,255,255,0.04)",
                  color: tab === key ? GOLD : MUTED,
                  border:
                    tab === key
                      ? `1px solid ${GOLD}40`
                      : "1px solid transparent",
                }}
              >
                {label}
              </button>
            ))}
          </div>
          {/* Content */}
          <div className="overflow-y-auto flex-1 px-6 py-5 relative z-10">
            {tab === "books" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {books.map((book, i) => (
                  <div
                    key={book.id}
                    className="flex flex-col overflow-hidden"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: 2,
                    }}
                  >
                    <div
                      className="flex-shrink-0 h-36 overflow-hidden"
                      style={{ borderRadius: 0 }}
                    >
                      <img
                        src={book.coverImageUrl}
                        alt={book.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "https://placehold.co/200x280/0d1a35/D4AF37?text=📖";
                        }}
                      />
                    </div>
                    <div className="p-3 flex flex-col flex-1">
                      <p
                        className="font-bold text-xs line-clamp-2 mb-1"
                        style={{ color: "#f9fafb" }}
                      >
                        {book.title}
                      </p>
                      {book.author && (
                        <p
                          className="text-[10px] mb-2"
                          style={{ color: MUTED }}
                        >
                          by {book.author}
                        </p>
                      )}
                      <div className="flex gap-2 mt-auto">
                        {book.buyLink && (
                          <a
                            href={book.buyLink}
                            target="_blank"
                            rel="noreferrer"
                            data-ocid={`zubeen.book.buy.${i + 1}`}
                            className="flex-1 flex items-center justify-center gap-1 py-1.5 text-[10px] font-bold hover:opacity-80 transition-opacity"
                            style={{
                              background: "rgba(34,197,94,0.15)",
                              color: "#4ADE80",
                              borderRadius: 2,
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
                            data-ocid={`zubeen.book.rent.${i + 1}`}
                            className="flex-1 flex items-center justify-center gap-1 py-1.5 text-[10px] font-bold hover:opacity-80 transition-opacity"
                            style={{
                              background: `${GOLD}12`,
                              color: GOLD,
                              borderRadius: 2,
                            }}
                          >
                            <BookOpen size={10} /> Rent
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {books.length === 0 && (
                  <div
                    className="col-span-3 text-center py-12"
                    style={{ color: MUTED }}
                  >
                    <BookOpen
                      size={32}
                      className="mx-auto mb-3"
                      style={{ color: `${GOLD}30` }}
                    />
                    <p>No books yet. Admin can add from Admin Panel.</p>
                  </div>
                )}
              </div>
            )}
            {tab === "gallery" && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {photos.map((photo, _i) => (
                  <div
                    key={photo.id}
                    className="group overflow-hidden relative"
                    style={{ aspectRatio: "1/1", borderRadius: 2 }}
                  >
                    <img
                      src={photo.url}
                      alt={photo.caption}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://placehold.co/300x300/0d1a35/D4AF37?text=📷";
                      }}
                    />
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2"
                      style={{
                        background:
                          "linear-gradient(transparent, rgba(0,0,0,0.7))",
                      }}
                    >
                      {photo.caption && (
                        <p className="text-[10px]" style={{ color: "#f9fafb" }}>
                          {photo.caption}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
                {photos.length === 0 && (
                  <div
                    className="col-span-3 text-center py-12"
                    style={{ color: MUTED }}
                  >
                    <Image
                      size={32}
                      className="mx-auto mb-3"
                      style={{ color: `${GOLD}30` }}
                    />
                    <p>No photos yet.</p>
                  </div>
                )}
              </div>
            )}
            {tab === "prizes" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {achievements.map((ach, _i) => {
                  const catC =
                    ACHIEVEMENT_COLORS[ach.category] ??
                    ACHIEVEMENT_COLORS.Other;
                  return (
                    <div
                      key={ach.id}
                      className="p-4"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: `1px solid ${catC.border}`,
                        borderRadius: 2,
                      }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className="text-[10px] font-bold px-2 py-0.5"
                          style={{
                            background: catC.bg,
                            color: catC.text,
                            borderRadius: 2,
                          }}
                        >
                          <Star size={8} className="inline mr-1" />
                          {ach.category}
                        </span>
                        <span className="text-[10px]" style={{ color: MUTED }}>
                          {ach.year}
                        </span>
                      </div>
                      <p
                        className="font-bold text-sm mb-1"
                        style={{ color: "#f9fafb" }}
                      >
                        {ach.title}
                      </p>
                      <p className="text-xs" style={{ color: MUTED }}>
                        {ach.description}
                      </p>
                    </div>
                  );
                })}
                {achievements.length === 0 && (
                  <div
                    className="col-span-2 text-center py-12"
                    style={{ color: MUTED }}
                  >
                    <Trophy
                      size={32}
                      className="mx-auto mb-3"
                      style={{ color: `${GOLD}30` }}
                    />
                    <p>No achievements yet.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

const SKELETON_KEYS = [
  "s0",
  "s1",
  "s2",
  "s3",
  "s4",
  "s5",
  "s6",
  "s7",
  "s8",
  "s9",
  "s10",
  "s11",
] as const;
const NAV_TABS = [
  { value: "all", label: "All" },
  { value: "movies_section", label: "Movies" },
  { value: "albums", label: "Albums" },
  { value: "bihu", label: "Bihu", style: SongStyle.bihu },
  { value: "romantic", label: "Romantic", style: SongStyle.romantic },
  { value: "modern", label: "Modern", style: SongStyle.modern },
  { value: "folk", label: "Folk", style: SongStyle.folk },
  { value: "devotional", label: "Devotional", style: SongStyle.devotional },
  { value: "sad", label: "Sad", style: SongStyle.sad },
  { value: "dance", label: "Dance", style: SongStyle.dance },
  { value: "patriotic", label: "Patriotic", style: SongStyle.patriotic },
  { value: "classical", label: "Classical", style: SongStyle.classical },
  { value: "children", label: "Children", style: SongStyle.children },
];

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function ZubeenGargTribute() {
  const { data: songs = [], isLoading } = useGetAllSongs();

  const heroTitle = (() => {
    try {
      return localStorage.getItem("zubeenHeroTitle") || "Zubeen Garg";
    } catch {
      return "Zubeen Garg";
    }
  })();
  const heroSubtitle = (() => {
    try {
      return localStorage.getItem("zubeenHeroSubtitle") || "Tribute";
    } catch {
      return "Tribute";
    }
  })();

  const [activeNav, setActiveNav] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [songPopupOpen, setSongPopupOpen] = useState(false);
  const [movieModalOpen, setMovieModalOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<MovieItem | null>(null);
  const [biographyOpen, setBiographyOpen] = useState(false);
  const [cultureFactoryOpen, setCultureFactoryOpen] = useState(false);

  const movies = useMemo(() => loadMovies(), []);

  // Show skeleton only after 200ms to prevent flash
  const [showSkeleton, setShowSkeleton] = useState(false);
  useEffect(() => {
    if (isLoading) {
      const t = setTimeout(() => setShowSkeleton(true), 200);
      return () => clearTimeout(t);
    }
    setShowSkeleton(false);
  }, [isLoading]);

  const filteredSongs = useMemo(() => {
    const tabDef = NAV_TABS.find((t) => t.value === activeNav);
    let list = songs;

    if (activeNav === "albums") {
      // Group by album — keep first song per album
      const seen = new Set<string>();
      list = list.filter((s) => {
        if (seen.has(s.album)) return false;
        seen.add(s.album);
        return true;
      });
    } else if (tabDef && "style" in tabDef && tabDef.style) {
      list = list.filter((s) => s.style === tabDef.style);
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
  }, [songs, activeNav, search]);

  const handleSongClick = useCallback((song: Song) => {
    setSelectedSong(song);
    setSongPopupOpen(true);
  }, []);

  const isMoviesSection = activeNav === "movies_section";

  return (
    <div
      className="min-h-screen relative"
      style={{ background: BG, color: "#f9fafb" }}
    >
      {/* ── Watermark ── */}
      <div
        aria-hidden
        className="fixed inset-0 pointer-events-none flex items-center justify-center overflow-hidden"
        style={{ zIndex: 0 }}
      >
        <img
          src="/assets/generated/zubeen-garg-portrait.dim_600x700.jpg"
          alt=""
          style={{
            width: "65vw",
            maxWidth: 700,
            objectFit: "contain",
            opacity: 0.04,
            filter: "sepia(1) hue-rotate(5deg) saturate(1.2) brightness(0.7)",
            userSelect: "none",
            WebkitUserSelect: "none",
          }}
        />
      </div>

      <div className="relative" style={{ zIndex: 1 }}>
        {/* ── Sticky Header ── */}
        <header
          className="sticky top-0 z-50"
          style={{
            background: "rgba(11,18,32,0.92)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
            {/* Left: back + title */}
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                data-ocid="zubeen.back.button"
                onClick={() => window.location.assign("/")}
                className="flex items-center gap-1.5 text-sm transition-colors hover:text-white flex-shrink-0"
                style={{ color: MUTED }}
              >
                <ArrowLeft size={15} />
                <span className="hidden sm:inline">Browse</span>
              </button>
              <div
                className="w-px h-4 flex-shrink-0"
                style={{ background: "rgba(255,255,255,0.1)" }}
              />
              <div className="min-w-0">
                <h1
                  className="font-bold text-sm leading-tight truncate"
                  style={{ color: "#f9fafb" }}
                >
                  Zubeen Garg
                </h1>
                <p className="text-[10px] leading-none" style={{ color: RED }}>
                  Tribute
                </p>
              </div>
            </div>
            {/* Right: biography + culture factory buttons */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <PillBtn
                ocid="zubeen.biography.button"
                onClick={() => setBiographyOpen(true)}
                active
              >
                <BookOpen size={13} /> Biography
              </PillBtn>
              <PillBtn
                ocid="zubeen.culturefactory.button"
                onClick={() => setCultureFactoryOpen(true)}
              >
                <Star size={13} /> Culture Factory
              </PillBtn>
            </div>
          </div>
        </header>

        {/* ── Hero Section ── */}
        <div
          className="relative py-8 sm:py-12 px-4 overflow-hidden"
          style={{
            background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${GOLD}18 0%, transparent 70%)`,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-8"
          >
            {/* Box-view photo */}
            <div className="flex-shrink-0 relative">
              <div
                className="overflow-hidden"
                style={{
                  width: 160,
                  height: 160,
                  borderRadius: 2,
                  border: `2px solid ${GOLD}50`,
                  boxShadow: `0 0 48px ${GOLD}30`,
                }}
              >
                <img
                  src="/assets/generated/zubeen-garg-portrait.dim_600x700.jpg"
                  alt="Zubeen Garg"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Red accent corner */}
              <div
                className="absolute -bottom-1 -right-1 w-8 h-8"
                style={{ background: RED, borderRadius: 2, opacity: 0.8 }}
              />
            </div>

            {/* Hero text */}
            <div className="text-center sm:text-left">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-medium"
                style={{
                  background: `${RED}15`,
                  border: `1px solid ${RED}30`,
                  borderRadius: 2,
                  color: RED,
                }}
              >
                <Music size={11} /> Tribute · Voice of Assam
              </div>
              <h2
                className="text-4xl sm:text-5xl font-bold leading-tight"
                style={{ color: "#f9fafb", textShadow: `0 0 60px ${GOLD}30` }}
              >
                {heroTitle}
              </h2>
              <p
                className="text-xl sm:text-2xl font-semibold mt-1"
                style={{ color: GOLD }}
              >
                {heroSubtitle}
              </p>
              <p className="text-sm mt-3 max-w-md" style={{ color: MUTED }}>
                Explore 40,000+ songs by the immortal voice of Assam — Bihu,
                Romantic, Folk, Bollywood, and more.
              </p>

              {/* Action row */}
              <div className="mt-5 flex flex-wrap gap-2">
                <PillBtn
                  ocid="zubeen.movie.button"
                  onClick={() => setMovieModalOpen(true)}
                  color={RED}
                >
                  <Clapperboard size={13} /> Featured Movie
                </PillBtn>
                <PillBtn dimmed>
                  <Music2 size={13} /> {songs.length}+ Songs
                </PillBtn>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Golden divider ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div
            className="h-px"
            style={{
              background: `linear-gradient(90deg, transparent, ${GOLD}50, transparent)`,
            }}
          />
        </div>

        {/* ── Category Navigation ── */}
        <div
          className="sticky z-40"
          style={{
            top: 56,
            background: "rgba(11,18,32,0.92)",
            backdropFilter: "blur(20px)",
            borderBottom: `1px solid ${GOLD}22`,
          }}
        >
          <div className="max-w-7xl mx-auto">
            {/* Tabs */}
            <div className="overflow-x-auto">
              <div
                className="flex items-center gap-0 px-4 sm:px-6"
                style={{ minWidth: "max-content" }}
              >
                {NAV_TABS.map(({ value, label }) => {
                  const isActive = activeNav === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      data-ocid={`zubeen.nav.${value}`}
                      onClick={() => setActiveNav(value)}
                      className="relative px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap"
                      style={{ color: isActive ? "#f9fafb" : MUTED }}
                    >
                      {label}
                      {isActive && (
                        <motion.div
                          layoutId="nav-indicator"
                          className="absolute bottom-0 left-0 right-0 h-0.5"
                          style={{ background: RED, borderRadius: 1 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ── Main Content ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          {/* Search bar (only for songs) */}
          {!isMoviesSection && (
            <div className="relative max-w-md mb-6">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: MUTED }}
              />
              <input
                data-ocid="zubeen.search.input"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search songs, albums..."
                className="w-full pl-9 pr-9 py-2.5 text-sm outline-none transition-colors"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 2,
                  color: "#f9fafb",
                }}
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: MUTED }}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          )}

          {/* Movies Section */}
          {isMoviesSection && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Film size={18} style={{ color: RED }} />
                <h2 className="font-bold text-lg" style={{ color: "#f9fafb" }}>
                  Zubeen Garg Movies
                </h2>
                <div
                  className="flex-1 h-px"
                  style={{ background: `${GOLD}30` }}
                />
              </div>
              {movies.length === 0 ? (
                <div
                  data-ocid="zubeen.movies.empty_state"
                  className="text-center py-16"
                  style={{
                    borderRadius: 2,
                    background: "rgba(255,255,255,0.02)",
                    border: `1px dashed ${GOLD}22`,
                  }}
                >
                  <Video
                    size={40}
                    className="mx-auto mb-3"
                    style={{ color: `${GOLD}30` }}
                  />
                  <p style={{ color: MUTED }}>
                    No movies added. Admin can add from Admin Panel → Movies
                    tab.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {movies.map((movie, i) => (
                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      index={i}
                      onClick={() => setSelectedMovie(movie)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Songs Grid */}
          {!isMoviesSection && (
            <>
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs" style={{ color: MUTED }}>
                  {filteredSongs.length}{" "}
                  {activeNav === "albums" ? "albums" : "songs"}
                  {search ? ` for "${search}"` : ""}
                </p>
              </div>

              {isLoading && showSkeleton ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {SKELETON_KEYS.map((k) => (
                    <SkeletonCard key={k} />
                  ))}
                </div>
              ) : filteredSongs.length === 0 ? (
                <div
                  data-ocid="zubeen.songs.empty_state"
                  className="text-center py-16"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    borderRadius: 2,
                  }}
                >
                  <Music
                    size={40}
                    className="mx-auto mb-3"
                    style={{ color: `${GOLD}30` }}
                  />
                  <p style={{ color: MUTED }}>
                    No songs found. Try a different search.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  <AnimatePresence mode="popLayout">
                    {filteredSongs.map((song, i) => (
                      <SongCard
                        key={song.id.toString()}
                        song={song}
                        index={i}
                        onClick={() => handleSongClick(song)}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </>
          )}
        </div>

        {/* ── Footer ── */}
        <div
          className="text-center py-8 px-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>
            A tribute to the immortal voice of Assam — 40,000+ recordings.
          </p>
          <p
            className="text-xs mt-2"
            style={{ color: "rgba(255,255,255,0.15)" }}
          >
            &copy; {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noreferrer"
              style={{ color: GOLD }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>

      {/* ── Modals ── */}
      <SongDetailPopup
        song={selectedSong}
        open={songPopupOpen}
        onClose={() => setSongPopupOpen(false)}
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
    </div>
  );
}
