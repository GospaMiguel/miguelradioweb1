import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import navidad2026_1 from "@/assets/galeria/comida-navidad-2026-1.jpg";
import navidad2026_2 from "@/assets/galeria/comida-navidad-2026-2.jpg";
import navidad2026_3 from "@/assets/galeria/comida-navidad-2026-3.jpg";
import navidad2026_4 from "@/assets/galeria/comida-navidad-2026-4.jpg";
import navidad2026_5 from "@/assets/galeria/comida-navidad-2026-5.jpg";
import navidad2026_6 from "@/assets/galeria/comida-navidad-2026-6.jpg";
import navidad2026_7 from "@/assets/galeria/comida-navidad-2026-7.jpg";
import comida2025Grupo1 from "@/assets/galeria/comida-2025-grupo1.jpg";
import comida2025Grupo2 from "@/assets/galeria/comida-2025-grupo2.jpg";
import comida2025Mesa1 from "@/assets/galeria/comida-2025-mesa1.jpg";
import comida2025Mesa2 from "@/assets/galeria/comida-2025-mesa2.jpg";
import comida2025Mesa3 from "@/assets/galeria/comida-2025-mesa3.jpg";
import comida2025Mesa4 from "@/assets/galeria/comida-2025-mesa4.jpg";
import comida2025Mesa5 from "@/assets/galeria/comida-2025-mesa5.jpg";
import actividadAstillero2025 from "@/assets/galeria/actividad-astillero-2025.png";
import muslera2025_1 from "@/assets/galeria/muslera-2025-1.jpg";
import muslera2025_2 from "@/assets/galeria/muslera-2025-2.jpg";
import muslera2025_3 from "@/assets/galeria/muslera-2025-3.jpg";
import muslera2025_4 from "@/assets/galeria/muslera-2025-4.jpg";
import muslera2025_5 from "@/assets/galeria/muslera-2025-5.jpg";
import navidad2024_1 from "@/assets/galeria/navidad-2024-1.png";
import navidad2024_2 from "@/assets/galeria/navidad-2024-2.png";
import navidad2024_3 from "@/assets/galeria/navidad-2024-3.png";
import navidad2024_4 from "@/assets/galeria/navidad-2024-4.png";
import grt2022_1 from "@/assets/galeria/grt-2022-1.jpg";
import grt2022_2 from "@/assets/galeria/grt-2022-2.jpg";
import grt2022_3 from "@/assets/galeria/grt-2022-3.jpg";
import grt2022_4 from "@/assets/galeria/grt-2022-4.jpg";
import ermita2021_1 from "@/assets/galeria/ermita-2021-1.png";
import ermita2021_2 from "@/assets/galeria/ermita-2021-2.png";
import renedo2021_1 from "@/assets/galeria/renedo-2021-1.jpg";
import renedo2021_2 from "@/assets/galeria/renedo-2021-2.jpg";
import renedo2021_3 from "@/assets/galeria/renedo-2021-3.jpg";
import renedo2021_4 from "@/assets/galeria/renedo-2021-4.jpg";
import renedo2025_1 from "@/assets/galeria/renedo-2025-1.jpg";
import renedo2025_2 from "@/assets/galeria/renedo-2025-2.jpg";
import renedo2025_3 from "@/assets/galeria/renedo-2025-3.jpg";
import renedo2025_4 from "@/assets/galeria/renedo-2025-4.jpg";
import renedo2025_5 from "@/assets/galeria/renedo-2025-5.jpg";
import renedo2025_6 from "@/assets/galeria/renedo-2025-6.jpg";
import renedo2025_7 from "@/assets/galeria/renedo-2025-7.jpg";
import renedo2025_8 from "@/assets/galeria/renedo-2025-8.jpg";
import renedo2025_9 from "@/assets/galeria/renedo-2025-9.jpg";
import renedo2025_10 from "@/assets/galeria/renedo-2025-10.jpg";
import renedo2025_11 from "@/assets/galeria/renedo-2025-11.jpg";
import renedo2025_12 from "@/assets/galeria/renedo-2025-12.jpg";
import mercadoAsturiano2024_1 from "@/assets/galeria/mercado-asturiano-2024-1.jpg";
export interface GalleryItem {
  thumbnail: string;
  full: string;
  alt: string;
  type: "image" | "video";
  videoId?: string;
}

export interface Category {
  id: string;
  name: string;
  items: GalleryItem[];
}

export const categories: Category[] = [
  // 2026 - Diciembre
  {
    id: "comida-navidad-2026",
    name: "COMIDA DE NAVIDAD DE 2026",
    items: [
      {
        thumbnail: navidad2026_1,
        full: navidad2026_1,
        alt: "Comida de Navidad de 2026 - Foto 1",
        type: "image",
      },
      {
        thumbnail: navidad2026_2,
        full: navidad2026_2,
        alt: "Comida de Navidad de 2026 - Foto 2",
        type: "image",
      },
      {
        thumbnail: navidad2026_3,
        full: navidad2026_3,
        alt: "Comida de Navidad de 2026 - Foto 3",
        type: "image",
      },
      {
        thumbnail: navidad2026_4,
        full: navidad2026_4,
        alt: "Comida de Navidad de 2026 - Foto 4",
        type: "image",
      },
      {
        thumbnail: navidad2026_5,
        full: navidad2026_5,
        alt: "Comida de Navidad de 2026 - Foto 5",
        type: "image",
      },
      {
        thumbnail: navidad2026_6,
        full: navidad2026_6,
        alt: "Comida de Navidad de 2026 - Foto 6",
        type: "image",
      },
      {
        thumbnail: navidad2026_7,
        full: navidad2026_7,
        alt: "Comida de Navidad de 2026 - Foto 7",
        type: "image",
      },
      {
        thumbnail: navidad2026_1,
        full: "",
        alt: "Vídeo de la Comida de Navidad de 2026",
        type: "video",
        videoId: "fB8bdap8_pM",
      },
    ],
  },
  // 2025 - Diciembre
  {
    id: "reunion-anual-2025",
    name: "Comida anual de amigos de esta asociación de Cantabria 2025",
    items: [
      {
        thumbnail: "https://i.ibb.co/XG2Mpvv/IMG-20251214-145258.jpg",
        full: "https://i.ibb.co/q2yV9PP/IMG-20251214-145258.jpg",
        alt: "Encuentro 2025 La Argolla - Imagen 1",
        type: "image",
      },
      {
        thumbnail: "https://i.ibb.co/WNCvMGdk/IMG-20251214-171524.jpg",
        full: "https://i.ibb.co/JWZjGmbv/IMG-20251214-171524.jpg",
        alt: "Encuentro 2025 La Argolla - Imagen 2",
        type: "image",
      },
      {
        thumbnail: "https://i.ibb.co/Gfnb8HHS/IMG-20251214-171623.jpg",
        full: "https://i.ibb.co/cKk7ZYYn/IMG-20251214-171623.jpg",
        alt: "Encuentro 2025 La Argolla - Imagen 3",
        type: "image",
      },
      {
        thumbnail: comida2025Grupo1,
        full: comida2025Grupo1,
        alt: "Comida anual 2025 - Foto de grupo 1",
        type: "image",
      },
      {
        thumbnail: comida2025Grupo2,
        full: comida2025Grupo2,
        alt: "Comida anual 2025 - Foto de grupo 2",
        type: "image",
      },
      {
        thumbnail: comida2025Mesa1,
        full: comida2025Mesa1,
        alt: "Comida anual 2025 - Mesa 1",
        type: "image",
      },
      {
        thumbnail: comida2025Mesa2,
        full: comida2025Mesa2,
        alt: "Comida anual 2025 - Mesa 2",
        type: "image",
      },
      {
        thumbnail: comida2025Mesa3,
        full: comida2025Mesa3,
        alt: "Comida anual 2025 - Mesa 3",
        type: "image",
      },
      {
        thumbnail: comida2025Mesa4,
        full: comida2025Mesa4,
        alt: "Comida anual 2025 - Mesa 4",
        type: "image",
      },
      {
        thumbnail: comida2025Mesa5,
        full: comida2025Mesa5,
        alt: "Comida anual 2025 - Mesa 5",
        type: "image",
      },
      {
        thumbnail: comida2025Grupo1,
        full: "",
        alt: "Video Comida anual 2025",
        type: "video",
        videoId: "3EQuBRx-QQg",
      },
    ],
  },
  // 2025 - Septiembre
  {
    id: "renedo-valencia-2025",
    name: "Virgen de Valencia Renedo 2025",
    items: [
      {
        thumbnail: renedo2025_1,
        full: renedo2025_1,
        alt: "Virgen de Valencia Renedo 2025 - Foto 1",
        type: "image",
      },
      {
        thumbnail: renedo2025_2,
        full: renedo2025_2,
        alt: "Virgen de Valencia Renedo 2025 - Foto 2",
        type: "image",
      },
      {
        thumbnail: renedo2025_3,
        full: renedo2025_3,
        alt: "Virgen de Valencia Renedo 2025 - Foto 3",
        type: "image",
      },
      {
        thumbnail: renedo2025_4,
        full: renedo2025_4,
        alt: "Virgen de Valencia Renedo 2025 - Foto 4",
        type: "image",
      },
      {
        thumbnail: renedo2025_5,
        full: renedo2025_5,
        alt: "Virgen de Valencia Renedo 2025 - Foto 5",
        type: "image",
      },
      {
        thumbnail: renedo2025_6,
        full: renedo2025_6,
        alt: "Virgen de Valencia Renedo 2025 - Foto 6",
        type: "image",
      },
      {
        thumbnail: renedo2025_7,
        full: renedo2025_7,
        alt: "Virgen de Valencia Renedo 2025 - Foto 7",
        type: "image",
      },
      {
        thumbnail: renedo2025_8,
        full: renedo2025_8,
        alt: "Virgen de Valencia Renedo 2025 - Foto 8",
        type: "image",
      },
      {
        thumbnail: renedo2025_9,
        full: renedo2025_9,
        alt: "Virgen de Valencia Renedo 2025 - Foto 9",
        type: "image",
      },
      {
        thumbnail: renedo2025_10,
        full: renedo2025_10,
        alt: "Virgen de Valencia Renedo 2025 - Foto 10",
        type: "image",
      },
      {
        thumbnail: renedo2025_11,
        full: renedo2025_11,
        alt: "Virgen de Valencia Renedo 2025 - Foto 11",
        type: "image",
      },
      {
        thumbnail: renedo2025_12,
        full: renedo2025_12,
        alt: "Virgen de Valencia Renedo 2025 - Foto 12",
        type: "image",
      },
    ],
  },
  // 2025 - Agosto
  {
    id: "muslera-2025",
    name: "Activación Fiestas Virgen de Muslera 2025",
    items: [
      {
        thumbnail: muslera2025_1,
        full: muslera2025_1,
        alt: "Activacion Virgen de Muslera 2025 - Foto 1",
        type: "image",
      },
      {
        thumbnail: muslera2025_2,
        full: muslera2025_2,
        alt: "Activacion Virgen de Muslera 2025 - Foto 2",
        type: "image",
      },
      {
        thumbnail: muslera2025_3,
        full: muslera2025_3,
        alt: "Activacion Virgen de Muslera 2025 - Foto 3",
        type: "image",
      },
      {
        thumbnail: muslera2025_4,
        full: muslera2025_4,
        alt: "Activacion Virgen de Muslera 2025 - Foto 4",
        type: "image",
      },
      {
        thumbnail: muslera2025_5,
        full: muslera2025_5,
        alt: "Activacion Virgen de Muslera 2025 - Foto 5",
        type: "image",
      },
    ],
  },
  // 2025 - Agosto
  {
    id: "actividad-astillero-2025",
    name: "Actividad extraescolares Astillero Agosto 2025",
    items: [
      {
        thumbnail: actividadAstillero2025,
        full: actividadAstillero2025,
        alt: "Actividad extraescolares Astillero 2025",
        type: "image",
      },
      {
        thumbnail: actividadAstillero2025,
        full: "",
        alt: "Video Actividad Astillero 2025",
        type: "video",
        videoId: "vkJiSSEt6WE",
      },
    ],
  },
  // 2024 - Diciembre
  {
    id: "navidad-2024",
    name: "Comida Navidad 2024",
    items: [
      {
        thumbnail: navidad2024_1,
        full: navidad2024_1,
        alt: "Comida Navidad 2024 - Foto 1",
        type: "image",
      },
      {
        thumbnail: navidad2024_2,
        full: navidad2024_2,
        alt: "Comida Navidad 2024 - Foto 2",
        type: "image",
      },
      {
        thumbnail: navidad2024_3,
        full: navidad2024_3,
        alt: "Comida Navidad 2024 - Tarta",
        type: "image",
      },
      {
        thumbnail: navidad2024_4,
        full: navidad2024_4,
        alt: "Comida Navidad 2024 - Tarta 2",
        type: "image",
      },
    ],
  },
  // 2024 - Mayo
  {
    id: "mercado-asturiano-2024",
    name: "Radioaficionados Santander mercado Asturiano 2024",
    items: [
      {
        thumbnail: mercadoAsturiano2024_1,
        full: mercadoAsturiano2024_1,
        alt: "Radioaficionados Santander mercado Asturiano 2024 - Foto 1",
        type: "image",
      },
    ],
  },
  // 2022
  {
    id: "grt-2022",
    name: "Ejercicio GRT 2022 desde Pico Otero",
    items: [
      {
        thumbnail: grt2022_1,
        full: grt2022_1,
        alt: "Ejercicio GRT 2022 - Foto 1",
        type: "image",
      },
      {
        thumbnail: grt2022_2,
        full: grt2022_2,
        alt: "Ejercicio GRT 2022 - Foto 2",
        type: "image",
      },
      {
        thumbnail: grt2022_3,
        full: grt2022_3,
        alt: "Ejercicio GRT 2022 - Foto 3",
        type: "image",
      },
      {
        thumbnail: grt2022_4,
        full: grt2022_4,
        alt: "Ejercicio GRT 2022 - Foto 4",
        type: "image",
      },
    ],
  },
  // 2021
  {
    id: "ermita-2021",
    name: "Año 2021 Activación en Ermita Santa Marina, Valdeprado del Río",
    items: [
      {
        thumbnail: ermita2021_1,
        full: ermita2021_1,
        alt: "Activación Ermita Santa Marina 2021 - Foto 1",
        type: "image",
      },
      {
        thumbnail: ermita2021_2,
        full: ermita2021_2,
        alt: "Activación Ermita Santa Marina 2021 - Foto 2",
        type: "image",
      },
    ],
  },
  // 2021
  {
    id: "renedo-2021",
    name: "Día de convivencia en monte en Renedo 2021",
    items: [
      {
        thumbnail: renedo2021_1,
        full: renedo2021_1,
        alt: "Convivencia Renedo 2021 - Foto 1",
        type: "image",
      },
      {
        thumbnail: renedo2021_2,
        full: renedo2021_2,
        alt: "Convivencia Renedo 2021 - Foto 2",
        type: "image",
      },
      {
        thumbnail: renedo2021_3,
        full: renedo2021_3,
        alt: "Convivencia Renedo 2021 - Foto 3",
        type: "image",
      },
      {
        thumbnail: renedo2021_4,
        full: renedo2021_4,
        alt: "Convivencia Renedo 2021 - Foto 4",
        type: "image",
      },
    ],
  },
];

const Galeria = () => {
  const [searchParams] = useSearchParams();
  const eventoParam = searchParams.get("evento");
  
  const [selectedCategory, setSelectedCategory] = useState<string>(
    eventoParam && categories.find(c => c.id === eventoParam) ? eventoParam : categories[0].id
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [currentMediaType, setCurrentMediaType] = useState<"image" | "video">("image");

  // Actualizar categoría cuando cambie el parámetro de URL
  useEffect(() => {
    if (eventoParam && categories.find(c => c.id === eventoParam)) {
      setSelectedCategory(eventoParam);
      setCurrentItemIndex(0);
      setCurrentMediaType("image");
    }
  }, [eventoParam]);

  const currentCategory = categories.find((cat) => cat.id === selectedCategory);
  const allItems = currentCategory?.items || [];
  
  // Separar fotos y videos
  const photos = allItems.filter((item) => item.type === "image");
  const videos = allItems.filter((item) => item.type === "video");
  
  // Items actuales según el tipo seleccionado
  const currentItems = currentMediaType === "image" ? photos : videos;

  const openLightbox = (index: number) => {
    setCurrentItemIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const goToPrevious = () => {
    setCurrentItemIndex((prev) => (prev === 0 ? currentItems.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentItemIndex((prev) => (prev === currentItems.length - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") goToPrevious();
    if (e.key === "ArrowRight") goToNext();
    if (e.key === "Escape") closeLightbox();
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation currentPage="galeria" />

      <div className="pt-24 md:pt-32 pb-12 md:pb-16 px-2 md:px-4">
        <div className="container mx-auto">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-8 md:mb-12 text-center">
            Galería
          </h1>

          {/* Selector de categorías */}
          <div className="mb-6 md:mb-8">
            <label htmlFor="category-select" className="block text-sm font-medium text-foreground mb-2">
              Seleccionar evento:
            </label>
            <select
              id="category-select"
              translate="no"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentItemIndex(0);
              }}
              className="notranslate w-full max-w-xl px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-primary focus:outline-none"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-6 md:gap-8">
            {/* Grid de imágenes y videos */}
            <main className="flex-1 space-y-8">
              {/* Tabs para Fotos y Videos */}
              <div className="flex gap-2 md:gap-4 border-b border-border pb-3 md:pb-4">
                <button
                  translate="no"
                  onClick={() => {
                    setCurrentMediaType("image");
                    setCurrentItemIndex(0);
                  }}
                  className={`notranslate px-4 md:px-6 py-2 rounded-lg font-semibold transition-colors text-sm md:text-base ${
                    currentMediaType === "image"
                      ? "bg-secondary text-secondary-foreground"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  <span key={`${selectedCategory}-photos-${photos.length}`}>
                    {`Fotos (${photos.length})`}
                  </span>
                </button>
                <button
                  translate="no"
                  onClick={() => {
                    setCurrentMediaType("video");
                    setCurrentItemIndex(0);
                  }}
                  className={`notranslate px-4 md:px-6 py-2 rounded-lg font-semibold transition-colors text-sm md:text-base ${
                    currentMediaType === "video"
                      ? "bg-accent text-accent-foreground"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  <span key={`${selectedCategory}-videos-${videos.length}`}>
                    {`Vídeos (${videos.length})`}
                  </span>
                </button>
              </div>

              {/* Grid de contenido */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-4">
                {currentItems.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => openLightbox(index)}
                    className="aspect-square overflow-hidden rounded-lg hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary relative"
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    {item.type === "video" && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                          <div className="w-0 h-0 border-l-[16px] border-l-white border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent ml-1" />
                        </div>
                      </div>
                    )}
                  </button>
                ))}
              </div>

              {currentItems.length === 0 && (
                <p className="text-foreground text-center py-12">
                  No hay {currentMediaType === "image" ? "fotos" : "videos"} en esta categoría.
                </p>
              )}
            </main>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={closeLightbox}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="dialog"
          aria-modal="true"
        >
          {/* Botón cerrar */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:bg-white/20 z-10"
            onClick={closeLightbox}
          >
            <X className="h-8 w-8" />
          </Button>

          {/* Flecha izquierda */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 z-10"
            onClick={(e) => {
              e.stopPropagation();
              goToPrevious();
            }}
          >
            <ChevronLeft className="h-12 w-12" />
          </Button>

          {/* Contenido: Imagen o Video */}
          {currentItems[currentItemIndex]?.type === "video" ? (
            <div
              className="relative aspect-video w-full max-w-[177.7778vh] shrink-0 bg-black"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={`https://www.youtube.com/embed/${currentItems[currentItemIndex]?.videoId}?autoplay=1`}
                title={currentItems[currentItemIndex]?.alt}
                className="absolute inset-0 h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <img
              src={currentItems[currentItemIndex]?.full}
              alt={currentItems[currentItemIndex]?.alt}
              className="max-h-[90vh] max-w-[90vw] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          )}

          {/* Flecha derecha */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 z-10"
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
          >
            <ChevronRight className="h-12 w-12" />
          </Button>

          {/* Contador */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
            {currentItemIndex + 1} / {currentItems.length}
          </div>
        </div>
      )}

      <footer className="bg-muted border-t border-border py-6 md:py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="font-display text-base md:text-lg font-bold text-primary mb-1 md:mb-2">
            Asociación Cantabra de Radioaficionados
          </p>
          <p className="text-foreground text-xs md:text-sm">
            © {new Date().getFullYear()} - Todos los derechos reservados
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Galeria;
