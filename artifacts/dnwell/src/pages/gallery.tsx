import { useState } from "react";
import img1 from "@assets/WhatsApp_Image_2026-06-02_at_19.59.58_1780424036711.jpeg";
import img2 from "@assets/WhatsApp_Image_2026-06-02_at_19.54.36_1780424036712.jpeg";
import img3 from "@assets/WhatsApp_Image_2026-06-02_at_19.55.48_1780424036713.jpeg";
import img4 from "@assets/WhatsApp_Image_2026-06-02_at_19.56.30_1780424036713.jpeg";
import img5 from "@assets/aa2_1780424087940.jpeg";
import img6 from "@assets/WhatsApp_Image_2026-06-02_at_19.52.48_1780424201034.jpeg";
import img7 from "@assets/WhatsApp_Image_2026-06-02_at_19.54.03_1780424201035.jpeg";
import img8 from "@assets/WhatsApp_Image_2026-06-02_at_20.00.00_(1)_1780424201036.jpeg";
import img9 from "@assets/WhatsApp_Image_2026-06-02_at_19.59.59_1780424201037.jpeg";

type Category = "All" | "School Outreach" | "Community Events" | "Health Screenings" | "Donation Drives";

interface GalleryItem {
  src: string;
  alt: string;
  category: Exclude<Category, "All">;
  caption: string;
}

const items: GalleryItem[] = [
  {
    src: img1,
    alt: "School outreach assembly",
    category: "School Outreach",
    caption: "Large-scale school assembly outreach — wellness awareness for hundreds of learners",
  },
  {
    src: img9,
    alt: "Students gathered at outreach event",
    category: "School Outreach",
    caption: "Engaging learners during a full school wellness day in Johannesburg",
  },
  {
    src: img8,
    alt: "Pads distribution at school",
    category: "Donation Drives",
    caption: "Distributing sanitary packs to girl learners at a Braamfontein school",
  },
  {
    src: img4,
    alt: "Sanitary pads donation packs",
    category: "Donation Drives",
    caption: "Stayfree pads prepared for distribution — tackling period poverty one pack at a time",
  },
  {
    src: img5,
    alt: "Community event with children receiving gift hampers",
    category: "Community Events",
    caption: "Community celebration — children receive gift hampers during a donation event",
  },
  {
    src: img2,
    alt: "RCP partnership event",
    category: "Community Events",
    caption: "Collaboration with the Refugee Children's Project (RCP) to provide access to basic services",
  },
  {
    src: img7,
    alt: "Dnwell team at Wits University grounds",
    category: "Community Events",
    caption: "The Dnwell team at a youth wellness fair on the Wits University campus",
  },
  {
    src: img6,
    alt: "Blood pressure screening at outreach",
    category: "Health Screenings",
    caption: "On-site blood pressure screening during a community health day",
  },
  {
    src: img3,
    alt: "Family planning street outreach",
    category: "Health Screenings",
    caption: "Street-level family planning and STI awareness — meeting youth where they are",
  },
];

const categories: Category[] = ["All", "School Outreach", "Community Events", "Health Screenings", "Donation Drives"];

export default function Gallery() {
  const [active, setActive] = useState<Category>("All");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered = active === "All" ? items : items.filter((i) => i.category === active);

  function openLightbox(item: GalleryItem) {
    setLightbox(item);
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    setLightbox(null);
    document.body.style.overflow = "";
  }

  function navigateLightbox(dir: 1 | -1) {
    if (!lightbox) return;
    const idx = filtered.indexOf(lightbox);
    const next = (idx + dir + filtered.length) % filtered.length;
    setLightbox(filtered[next]);
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero banner */}
      <section className="bg-[#1a2744] py-20 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <p className="text-sm font-semibold tracking-widest text-[#8a9e4a] uppercase mb-3">
            See Us in Action
          </p>
          <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
            Our Gallery
          </h1>
          <p className="max-w-2xl mx-auto text-white/75 text-lg">
            Real moments from our outreach drives, donation events, health screenings, and community partnerships across Johannesburg.
          </p>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="sticky top-20 z-10 bg-white border-b border-border shadow-sm">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex gap-2 overflow-x-auto py-3 scrollbar-hide" data-testid="gallery-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                data-testid={`gallery-filter-${cat.toLowerCase().replace(/ /g, "-")}`}
                className={`whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition-colors flex-shrink-0 ${
                  active === cat
                    ? "bg-[#1a2744] text-white"
                    : "bg-muted text-muted-foreground hover:bg-[#1a2744]/10 hover:text-[#1a2744]"
                }`}
              >
                {cat}
                {cat === "All" && (
                  <span className="ml-2 text-xs opacity-70">{items.length}</span>
                )}
                {cat !== "All" && (
                  <span className="ml-2 text-xs opacity-70">
                    {items.filter((i) => i.category === cat).length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            data-testid="gallery-grid"
          >
            {filtered.map((item, idx) => (
              <button
                key={idx}
                onClick={() => openLightbox(item)}
                data-testid={`gallery-item-${idx}`}
                className="group relative overflow-hidden rounded-2xl bg-muted shadow-md hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#1a2744]"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-left">
                  <span className="text-xs font-semibold text-[#8a9e4a] uppercase tracking-wider mb-1">
                    {item.category}
                  </span>
                  <p className="text-white text-sm leading-snug">{item.caption}</p>
                </div>
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="bg-white/20 backdrop-blur-sm rounded-full p-1.5 flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                    </svg>
                  </span>
                </div>
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-16">No photos in this category yet.</p>
          )}
        </div>
      </section>

      {/* CTA strip */}
      <section className="bg-[#f5f0e8] py-12">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="font-playfair text-2xl md:text-3xl font-bold text-[#1a2744] mb-3">
            Want to see more? Get involved.
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Join us at our next outreach event or support our work with a donation — every contribution reaches real youth in Johannesburg.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="/contact"
              data-testid="gallery-cta-contact"
              className="inline-flex items-center justify-center rounded-full bg-[#1a2744] text-white px-8 py-3 text-sm font-medium hover:bg-[#1a2744]/90 transition-colors"
            >
              Contact Us
            </a>
            <a
              href="/partners"
              data-testid="gallery-cta-donate"
              className="inline-flex items-center justify-center rounded-full border-2 border-[#1a2744] text-[#1a2744] px-8 py-3 text-sm font-medium hover:bg-[#1a2744] hover:text-white transition-colors"
            >
              Donate Now
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={closeLightbox}
          data-testid="gallery-lightbox"
        >
          <button
            onClick={closeLightbox}
            data-testid="lightbox-close"
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2"
            aria-label="Close"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
            data-testid="lightbox-prev"
            className="absolute left-4 text-white/80 hover:text-white p-2"
            aria-label="Previous"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div
            className="max-w-4xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-h-[75vh] w-auto rounded-xl object-contain shadow-2xl"
            />
            <div className="text-center">
              <span className="text-xs font-semibold text-[#8a9e4a] uppercase tracking-wider">
                {lightbox.category}
              </span>
              <p className="text-white/90 mt-1 text-sm max-w-xl">{lightbox.caption}</p>
            </div>
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
            data-testid="lightbox-next"
            className="absolute right-4 text-white/80 hover:text-white p-2"
            aria-label="Next"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
