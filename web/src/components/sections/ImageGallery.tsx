import React, { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CarouselApi } from "@/components/ui/carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Separator } from "../extensions/Separator";

interface GalleryImage {
  image: string;
  title?: string;
  subtitle?: string;
}

interface ImageGalleryProps {
  images: GalleryImage[];
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({ images }) => {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  React.useEffect(() => {
    if (!carouselApi) return;
    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
    };
    updateSelection();
    carouselApi.on("select", updateSelection);
    return () => {
      carouselApi.off("select", updateSelection);
    };
  }, [carouselApi]);

  if (!images || images.length === 0) return null;

  return (
    <section className="py-2">
      <Separator label={<span className="px-2">⏥</span>} gradient />
      <div className="container">
    
        <div className="mb-8 flex flex-col justify-between md:mb-14 md:flex-row md:items-end lg:mb-16">
          <div>
            <p className="mb-6 text-xs font-medium uppercase tracking-wider">
              Gallery
            </p>
            <h2 className="mb-3 text-xl font-semibold md:mb-4 md:text-4xl lg:mb-6">
              Explore program highlights
            </h2>
          </div>
          <div className="mt-8 flex shrink-0 items-center justify-center gap-2">
            <Button
              size="icon"
              variant="outline"
              onClick={() => {
                carouselApi?.scrollPrev();
              }}
              disabled={!canScrollPrev}
              className="disabled:pointer-events-auto"
            >
              <ArrowLeft className="size-5" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={() => {
                carouselApi?.scrollNext();
              }}
              disabled={!canScrollNext}
              className="disabled:pointer-events-auto"
            >
              <ArrowRight className="size-5" />
            </Button>
          </div>
        </div>
      </div>
      <div className="w-full">
        <Carousel
          setApi={setCarouselApi}
          opts={{
            breakpoints: {
              '(max-width: 768px)': {
                dragFree: true,
              },
            },
          }}
        >
          <CarouselContent className="ml-[calc(theme(container.padding)-20px)] mr-[calc(theme(container.padding))] 2xl:ml-[calc(50vw-700px+theme(container.padding)-20px)] 2xl:mr-[calc(50vw-700px+theme(container.padding))]">
            {images.map((img, i) => (
              <CarouselItem
                key={i}
                className="pl-[20px] md:max-w-[452px]"
              >
                <Dialog>
                  <DialogTrigger asChild>
                    <div
                      className="group flex flex-col justify-between cursor-pointer"
                    >
                      <div>
                        <div className="flex aspect-[3/2] text-clip rounded-xl">
                          <div className="flex-1">
                            <div className="relative size-full origin-bottom transition duration-300 group-hover:scale-105">
                              <img
                                src={img.image}
                                alt={img.title || `Image ${i + 1}`}
                                className="size-full object-cover object-center"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mb-2 line-clamp-3 break-words pt-4 text-lg font-medium md:mb-3 md:pt-4 md:text-xl lg:pt-4 lg:text-2xl">
                        {img.title}
                      </div>
                      <div className="mb-8 line-clamp-2 text-sm text-muted-foreground md:mb-12 md:text-base lg:mb-9">
                        {img.subtitle}
                      </div>
                    
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl p-0 overflow-hidden">
                    <img
                      src={img.image}
                      alt={img.title}
                      className="w-full object-cover max-h-[75vh]"
                    />
                    {(img.title || img.subtitle) && (
                      <div className="p-4 bg-background border-t space-y-1">
                        {img.title && <h3 className="text-lg font-semibold">{img.title}</h3>}
                        {img.subtitle && <p className="text-sm text-muted-foreground">{img.subtitle}</p>}
                      </div>
                    )}
                  </DialogContent>
                </Dialog>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};
