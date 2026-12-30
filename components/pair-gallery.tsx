"use client";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useState } from "react";
import { photoPreview, type Pair } from "@/lib/store";

export default function PairGallery({ pair }: { pair: Pair }) {
  const [view, setView] = useState(0);
  const videoIndex = view - pair.photos.length;
  const isVideo = videoIndex >= 0;
  const total = pair.photos.length + pair.videos.length;
  const label = isVideo ? pair.videoLabels[videoIndex] : pair.photoLabels[view];
  return (
    <div className="inspection-gallery">
      {isVideo ? (
        <video
          key={pair.videos[videoIndex]}
          className="detail-photo"
          controls
          playsInline
          preload="metadata"
          poster={photoPreview(pair.photos[0], 480)}
          src={pair.videos[videoIndex]}
          aria-label={label}
        />
      ) : (
        <a
          href={pair.photos[view]}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open full-size ${label} of ${pair.name}`}
        >
          <Image
            key={view}
            className="detail-photo photo-change"
            width={700}
            height={700}
            loading="eager"
            src={photoPreview(pair.photos[view], 960)}
            alt={`${pair.name} — ${label}`}
          />
        </a>
      )}
      <div className="media-caption">
        <span aria-live="polite">
          {label} · {view + 1}/{total}
        </span>
        {total > 1 && (
          <div className="gallery-controls">
            <button
              aria-label="Previous view"
              disabled={view === 0}
              onClick={() => setView(view - 1)}
            >
              <ChevronLeft size={19} />
            </button>
            <button
              aria-label="Next view"
              disabled={view === total - 1}
              onClick={() => setView(view + 1)}
            >
              <ChevronRight size={19} />
            </button>
          </div>
        )}
      </div>
      {total > 1 && (
        <div className="thumbs" aria-label="Pair media">
          {pair.photos.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Show ${pair.photoLabels[i]}`}
              onClick={() => setView(i)}
              aria-pressed={view === i}
            >
              <Image
                src={photoPreview(src, 128)}
                width={54}
                height={54}
                alt=""
              />
            </button>
          ))}
          {pair.videos.map((src, i) => (
            <button
              key={src}
              className="video-thumb"
              title={pair.videoLabels[i]}
              onClick={() => setView(pair.photos.length + i)}
              aria-pressed={videoIndex === i}
            >
              <Play size={14} />
              {pair.videos.length === 1 ? "Video" : `Video ${i + 1}`}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
