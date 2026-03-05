import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface LightboxProps {
  images: string[];
  initialIndex?: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const Lightbox = ({ images, initialIndex = 0, open, onOpenChange }: LightboxProps) => {
  const [index, setIndex] = useState(initialIndex);

  const prev = () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl w-[95vw] p-0 bg-black/95 border-none">
        <button onClick={() => onOpenChange(false)} className="absolute top-3 right-3 z-20 text-white/70 hover:text-white">
          <X size={24} />
        </button>
        <div className="relative flex items-center justify-center min-h-[60vh]">
          {images.length > 1 && (
            <button onClick={prev} className="absolute left-2 z-10 bg-white/10 hover:bg-white/20 rounded-full p-2 text-white">
              <ChevronLeft size={24} />
            </button>
          )}
          <img
            src={images[index]}
            alt={`Image ${index + 1}`}
            className="max-h-[80vh] max-w-full object-contain rounded"
          />
          {images.length > 1 && (
            <button onClick={next} className="absolute right-2 z-10 bg-white/10 hover:bg-white/20 rounded-full p-2 text-white">
              <ChevronRight size={24} />
            </button>
          )}
        </div>
        {images.length > 1 && (
          <div className="flex justify-center gap-1.5 pb-4">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-2 h-2 rounded-full transition-colors ${i === index ? "bg-white" : "bg-white/30"}`}
              />
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default Lightbox;
