import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

interface ZoomableImageProps {
  src: string;
  alt: string;
  className?: string;
}

/** Image that opens full-screen when tapped (pinch-zoom works inside the viewer). */
export const ZoomableImage: React.FC<ZoomableImageProps> = ({ src, alt, className }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onClick={() => setOpen(true)}
        className={`${className ?? ""} cursor-zoom-in`}
      />
      {open &&
        createPortal(
        <div
          role="dialog"
          aria-label={alt}
          className="fixed inset-0 z-[70] bg-slate-950/90 flex items-center justify-center p-3"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="absolute top-3 end-3 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="max-w-full max-h-full overflow-auto rounded-2xl bg-white" style={{ touchAction: "pinch-zoom pan-x pan-y" }}>
            <img
              src={src}
              alt={alt}
              onClick={(e) => e.stopPropagation()}
              className="block max-w-[96vw] max-h-[88vh] w-auto h-auto object-contain"
            />
          </div>
        </div>,
          document.body
        )}
    </>
  );
};
