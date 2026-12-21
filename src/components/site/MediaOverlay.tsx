/* eslint-disable prettier/prettier */

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Play,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

type MediaType = "videos" | "photos";

interface MediaOverlayProps {
  open: boolean;
  onClose: () => void;
}

const PIXIESET_URL = "https://tunesshot.pixieset.com/justusboys/";

const videos = [
  { id: 1, title: "Inaugural Event Interview-01", url: "https://res.cloudinary.com/cqoinyu6/video/upload/v1797873359/IMG_4201.mov" },
  { id: 2, title: "Inaugural Event Highlight", url: "https://res.cloudinary.com/cqoinyu6/video/upload/v1797882526/IMG_4148.mov" },
  { id: 3, title: "Video collection 03", url: "" },
  { id: 4, title: "Video collection 04", url: "" },
];

const photos = [
  {
    id: 1,
    title: "Photo collection 01",
    url: "https://res.cloudinary.com/cqoinyu6/image/upload/f_auto,q_auto/IMG_8272",
  },
  {
    id: 2,
    title: "Photo collection 02",
    url: "https://res.cloudinary.com/cqoinyu6/image/upload/f_auto,q_auto/IMG_8584.jpg",
  },
  {
    id: 3,
    title: "Photo collection 03",
    url: "https://res.cloudinary.com/cqoinyu6/image/upload/v1797866534/IMG_8566.jpg",
  },
  {
    id: 4,
    title: "Photo collection 04",
    url: "https://res.cloudinary.com/cqoinyu6/image/upload/v1797866534/IMG_8557.jpg",
  },
  {
    id: 5,
    title: "Photo collection 05",
    url: "https://res.cloudinary.com/cqoinyu6/image/upload/v1797866518/IMG_8345.jpg",
  },
  {
    id: 6,
    title: "Photo collection 06",
    url: "https://res.cloudinary.com/cqoinyu6/image/upload/v1797866532/IMG_8544.jpg",
  },
  {
    id: 7,
    title: "Photo collection 07",
    url: "https://res.cloudinary.com/cqoinyu6/image/upload/v1797866532/IMG_8536.jpg",
  },
  {
    id: 8,
    title: "Photo collection 08",
    url: "https://res.cloudinary.com/cqoinyu6/image/upload/v1797866517/IMG_8329.jpg",
  },
  {
    id: 9,
    title: "Photo collection 09",
    url: "https://res.cloudinary.com/cqoinyu6/image/upload/v1797866529/IMG_8495.jpg",
  },
  {
    id: 10,
    title: "Photo collection 10",
    url: "https://res.cloudinary.com/cqoinyu6/image/upload/v1797866528/IMG_8489.jpg",
  },
];

export function MediaOverlay({
  open,
  onClose,
}: MediaOverlayProps) {
  const [activeTab, setActiveTab] =
    useState<MediaType>("videos");

  const [photoIndex, setPhotoIndex] = useState(0);

  const currentPhoto = photos[photoIndex];
  const showingPixiesetLink = photoIndex >= photos.length;

  // Lock background scrolling while the overlay is open.
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  // Reset slideshow when the overlay opens.
  useEffect(() => {
    if (open) {
      setPhotoIndex(0);
    }
  }, [open]);

  // Keyboard navigation and Escape key.
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (activeTab === "photos") {
        if (event.key === "ArrowRight") {
          setPhotoIndex((current) =>
            Math.min(current + 1, photos.length)
          );
        }

        if (event.key === "ArrowLeft") {
          setPhotoIndex((current) =>
            Math.max(current - 1, 0)
          );
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, activeTab, onClose]);

  const nextPhoto = () => {
    setPhotoIndex((current) =>
      Math.min(current + 1, photos.length)
    );
  };

  const previousPhoto = () => {
    setPhotoIndex((current) =>
      Math.max(current - 1, 0)
    );
  };

  // Render directly under document.body to escape
  // parent containers, transforms and overflow restrictions.
  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
        className="fixed inset-0 z-[99999] flex h-[100dvh] w-screen items-start justify-center overflow-hidden bg-black/90 backdrop-blur-xl p-0 sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="media-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.97, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 10 }}
            transition={{ duration: 0.25 }}
            className="relative flex h-[100dvh] max-h-[100dvh] w-full min-h-0 flex-col overflow-hidden border border-white/10 bg-[#111] px-4 pb-4 pt-[max(4rem,env(safe-area-inset-top))] shadow-2xl sm:h-auto sm:max-h-[calc(100dvh-2rem)] sm:max-w-6xl sm:rounded-3xl sm:p-8"
          >
            {/* Header */}
            <div className="flex shrink-0 items-start justify-between gap-3">
              <div>
                <span className="eyebrow text-primary">
                  THE J.U.B EXPERIENCE
                </span>

                <h2
                  id="media-title"
                  className="font-display mt-1 text-2xl leading-tight text-white sm:mt-2 sm:text-5xl"
                >
                  Moments & Memories.
                </h2>

                <p className="mt-1 text-xs text-white/50 sm:mt-2 sm:text-sm">
                  A little look into everything we do.
                </p>
              </div>

              <button
                onClick={onClose}
                aria-label="Close media gallery"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15"
              >
                <X size={19} />
              </button>
            </div>

            {/* Tabs */}
            <div className="mt-8 flex shrink-0 justify-center">
              <div className="inline-flex rounded-full border border-white/10 bg-white/[0.06] p-1">
                <button
                  onClick={() => setActiveTab("videos")}
                  className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-sm transition-all ${
                    activeTab === "videos"
                      ? "bg-white text-black shadow-lg"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  <Play size={15} />
                  Videos
                </button>

                <button
                  onClick={() => setActiveTab("photos")}
                  className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-sm transition-all ${
                    activeTab === "photos"
                      ? "bg-white text-black shadow-lg"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  <ImageIcon size={15} />
                  Photos
                </button>
              </div>
            </div>

            <div className="mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain sm:mt-6">
              {/* Media Content */}
              <AnimatePresence mode="wait">
                {activeTab === "photos" ? (
                  <motion.div
                    key="photos"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="mt-8 flex flex-1 flex-col"
                  >
                    {/* Photo Viewer */}
                    <div className="relative flex min-h-[280px] flex-1 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/40 sm:min-h-[400px]">
                      {!showingPixiesetLink ? (
                        <>
                          <AnimatePresence mode="wait">
                            <motion.img
                              key={currentPhoto?.id}
                              src={currentPhoto?.url}
                              alt={currentPhoto?.title}
                              loading="eager"
                              initial={{ opacity: 0, scale: 0.98 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.98 }}
                              transition={{ duration: 0.25 }}
                              className="max-h-[55dvh] w-full object-contain"
                            />
                          </AnimatePresence>

                          {/* Previous */}
                          <button
                            onClick={previousPhoto}
                            disabled={photoIndex === 0}
                            aria-label="Previous photo"
                            className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition hover:bg-white hover:text-black disabled:pointer-events-none disabled:opacity-20 sm:left-5 sm:h-12 sm:w-12"
                          >
                            <ChevronLeft size={25} />
                          </button>

                          {/* Next */}
                          <button
                            onClick={nextPhoto}
                            aria-label="Next photo"
                            className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition hover:bg-white hover:text-black sm:right-5 sm:h-12 sm:w-12"
                          >
                            <ChevronRight size={25} />
                          </button>
                        </>
                      ) : (
                        /* Pixieset Redirect */
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex flex-col items-center px-6 py-16 text-center"
                        >
                          <div className="mb-5 grid h-16 w-16 place-items-center rounded-full border border-white/15 bg-white/5 text-white">
                            <ImageIcon size={28} />
                          </div>

                          <span className="text-xs uppercase tracking-[0.25em] text-primary">
                            THE COMPLETE COLLECTION
                          </span>

                          <h3 className="font-display mt-4 text-3xl text-white sm:text-4xl">
                            There's more to explore.
                          </h3>

                          <p className="mt-3 max-w-md text-sm leading-6 text-white/50">
                            Explore the full collection of photographs
                            from our experiences and previous outings.
                          </p>

                          <a
                            href={PIXIESET_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-7 inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black transition hover:bg-white/80"
                          >
                            View Full Gallery
                            <ExternalLink size={16} />
                          </a>
                        </motion.div>
                      )}
                    </div>

                    {/* Photo Information and Navigation */}
                    <div className="mt-5 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm text-white/80">
                          {showingPixiesetLink
                            ? "Complete photo collection"
                            : currentPhoto?.title}
                        </p>

                        <p className="mt-1 text-xs text-white/35">
                          {showingPixiesetLink
                            ? "You've reached the end of this preview."
                            : `${photoIndex + 1} of ${photos.length} photos`}
                        </p>
                      </div>

                      {!showingPixiesetLink && (
                        <div className="flex gap-1.5">
                          {photos.map((photo, index) => (
                            <button
                              key={photo.id}
                              onClick={() => setPhotoIndex(index)}
                              aria-label={`Go to photo ${index + 1}`}
                              className={`h-1.5 rounded-full transition-all ${
                                photoIndex === index
                                  ? "w-6 bg-white"
                                  : "w-1.5 bg-white/25 hover:bg-white/60"
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Next Collection Link */}
                    {showingPixiesetLink && (
                      <button
                        onClick={previousPhoto}
                        className="mt-5 self-center text-xs text-white/50 transition hover:text-white"
                      >
                        <ChevronLeft size={14} className="mr-1 inline" />
                        Back to photos
                      </button>
                    )}
                  </motion.div>
                ) : (
                  /* Videos */
                  <motion.div
                    key="videos"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2"
                  >
                    {videos.map((item) => (
                      <div key={item.id} className="group">
                        <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
                          {item.url ? (
                            <iframe
                              src={item.url}
                              title={item.title}
                              className="h-full w-full"
                              allowFullScreen
                              allow="autoplay; encrypted-media; picture-in-picture"
                            />
                          ) : (
                            <div className="flex h-full flex-col items-center justify-center gap-3 text-white/30">
                              <Play size={32} strokeWidth={1.2} />
                              <span className="text-xs uppercase tracking-widest">
                                Video placeholder
                              </span>
                            </div>
                          )}
                        </div>

                        <p className="mt-3 text-sm text-white/75">
                          {item.title}
                        </p>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="mt-8 shrink-0 border-t border-white/10 pt-5 text-center">
              <p className="text-xs tracking-wide text-white/35">
                JUST US BOYS · GOOD PEOPLE. GREAT MOMENTS.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
