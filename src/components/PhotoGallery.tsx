import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, ImagePlus, Maximize2, X } from 'lucide-react';
import { COMPANY_INFO, GALLERY_PHOTOS, GalleryPhoto } from '../data/redbullData';

type GalleryFilter = 'all' | 'fleet' | 'packing' | 'vehicles' | 'warehouse';

const GALLERY_TABS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All Operations' },
  { id: 'fleet', label: 'Fleet & Crew' },
  { id: 'packing', label: 'Packing Standards' },
  { id: 'vehicles', label: 'Vehicle Carriers' },
  { id: 'warehouse', label: 'Warehousing' },
];

export const PhotoGallery: React.FC = () => {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [customPhotos, setCustomPhotos] = useState<GalleryPhoto[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const allPhotos = [...GALLERY_PHOTOS, ...customPhotos];
  const filteredPhotos =
    filter === 'all' ? allPhotos : allPhotos.filter((p) => p.category === filter);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredPhotos.length]);

  const handleUploadPhotos = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
          const newPhoto: GalleryPhoto = {
            id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            title: cleanName || 'Field Operations Snapshot',
            location: 'Greater Noida Dispatch',
            category: 'fleet',
            image: reader.result,
            alt: `${cleanName} - Redbull Packers and Movers`,
            caption: 'Added operational fleet & relocation photograph.',
          };
          setCustomPhotos((prev) => [...prev, newPhoto]);
        }
      };
      reader.readAsDataURL(file);
    });

    e.target.value = '';
  };

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#D91E2A] mb-2">Operations &amp; Fleet Gallery</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#0B162C] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Real Trucks, Packing Crew &amp; Storage Facilities
            </h2>
            <p className="text-slate-600 mt-3 text-base leading-relaxed">
              Inspect our closed-container fleet, multi-layer wrapping workflow, hydraulic car
              carriers, and verified Justdial directory listings.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleUploadPhotos}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B162C] bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ImagePlus className="w-4 h-4 text-[#D91E2A]" />
              <span>Upload Field Photos</span>
            </button>

            <a
              href={COMPANY_INFO.justdialProfile1}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#0B162C] hover:bg-[#132240] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Justdial Gallery 1</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href={COMPANY_INFO.justdialProfile2}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#D91E2A] hover:bg-[#B91722] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Justdial Gallery 2</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery photos"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg mb-8"
        >
          {GALLERY_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(tab.id);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#0B162C] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B162C]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, index) => (
            <figure
              key={photo.id}
              className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D91E2A]"
              >
                {!failedIds[photo.id] ? (
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedIds((prev) => ({ ...prev, [photo.id]: true }))}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-slate-100 text-slate-600">
                    <span className="text-sm font-semibold text-[#0B162C]">{photo.title}</span>
                  </div>
                )}

                <span className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#0B162C]/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </button>

              <figcaption className="p-5">
                <p className="text-xs font-medium text-slate-500 mb-1">{photo.location}</p>
                <h3 className="font-display text-base font-bold text-[#0B162C]">{photo.title}</h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">{photo.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0B162C]/92 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-black flex items-center justify-center">
              <img
                src={activePhoto.image}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo viewer"
                className="absolute top-3 right-3 w-10 h-10 rounded-lg bg-white/95 text-[#0B162C] hover:bg-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-white/90 text-[#0B162C] hover:bg-white flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                    }
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-white/90 text-[#0B162C] hover:bg-white flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white">
              <div>
                <p className="text-xs text-slate-500">{activePhoto.location}</p>
                <h4 className="font-display text-lg font-bold text-[#0B162C]">
                  {activePhoto.title}
                </h4>
                <p className="text-sm text-slate-600">{activePhoto.caption}</p>
              </div>
              <span className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
                {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
