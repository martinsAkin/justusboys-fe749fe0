/* eslint-disable prettier/prettier */

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Play, Image as ImageIcon } from "lucide-react";

type MediaType = "videos" | "photos";

interface MediaOverlayProps {
  open: boolean;
  onClose: () => void;
}

const videos = [
  { id: 1, title: "Video collection 01", url: "" },
  { id: 2, title: "Video collection 02", url: "" },
  { id: 3, title: "Video collection 03", url: "" },
  { id: 4, title: "Video collection 04", url: "" },
];

const photos = [
  { id: 1, title: "Photo collection 01", url: "" },
  { id: 2, title: "Photo collection 02", url: "" },
  { id: 3, title: "Photo collection 03", url: "" },
  { id: 4, title: "Photo collection 04", url: "" },
];

export function MediaOverlay({ open, onClose }: MediaOverlayProps) {
  const [activeTab, setActiveTab] = useState<MediaType>("videos");

  const items = activeTab === "videos" ? videos : photos;

  useEffect(() => {
    if (!open) return;
  
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4 backdrop-blur-xl"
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
            initial={{ opacity: 0, scale: 0.94, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 15 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-5xl max-h-[88dvh] overflow-y-auto rounded-3xl border border-white/15 bg-[#111]/85 p-5 shadow-2xl backdrop-blur-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="eyebrow text-primary">THE JU B EXPERIENCE</span>
                <h2
                  id="media-title"
                  className="font-display mt-2 text-3xl text-white sm:text-5xl"
                >
                  Moments & Memories.
                </h2>
                <p className="mt-2 text-sm text-white/50">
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

            {/* Toggle */}
            <div className="mt-8 flex justify-center">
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

            {/* Media grid */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2"
            >
              {items.map((item) => (
                <div key={item.id} className="group">
                  <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
                    {item.url ? (
                      activeTab === "videos" ? (
                        <iframe
                          src={item.url}
                          title={item.title}
                          className="h-full w-full"
                          allowFullScreen
                          allow="autoplay; encrypted-media; picture-in-picture"
                        />
                      ) : (
                        <img
                          src={item.url}
                          alt={item.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      )
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center gap-3 text-white/30">
                        {activeTab === "videos" ? (
                          <Play size={32} strokeWidth={1.2} />
                        ) : (
                          <ImageIcon size={32} strokeWidth={1.2} />
                        )}
                        <span className="text-xs tracking-widest uppercase">
                          {activeTab === "videos"
                            ? "Video placeholder"
                            : "Photo placeholder"}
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

            <div className="mt-8 border-t border-white/10 pt-5 text-center">
              <p className="text-xs tracking-wide text-white/35">
                JUST US BOYS · GOOD PEOPLE. GREAT MOMENTS.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
