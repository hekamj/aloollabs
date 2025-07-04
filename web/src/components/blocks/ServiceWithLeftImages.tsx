import { Button } from "../ui/button";

interface ServiceWithLeftImagesProps {
    title?: string;
    subtitle?: string;
    contain_image?: boolean;
    primary_label?: string;
    primary_url?: string;
    secondary_label?: string;
    secondary_url?: string;
    images?: Array<{ image: string }>;
}

// SVG brushstroke for collage backgrounds
const Brushstroke = ({ color, className }: { color: string; className?: string }) => (
    <svg viewBox="0 0 200 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M5 20 Q60 40 200 20 Q120 0 5 20 Z" fill={color} />
    </svg>
);

const ServiceWithLeftImages = ({
    title,
    subtitle,
    primary_label,
    primary_url,
    secondary_label,
    secondary_url,
    images = [],
}: ServiceWithLeftImagesProps) => {
    // Prepare up to 4 images for the collage
    const collage = images.slice(0, 4).map((item) => item.image);

    return (
        <section className="w-full bg-background ">
            <div className="container mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-10 px-4 md:px-8">
                {/* Collage Section */}
                <div className="relative w-full lg:w-1/2 flex justify-center items-center min-h-[420px]">
                    {/* Top Left */}
                    {collage[0] && (
                        <div className="absolute left-0 top-12 z-10 w-auto h-64 rounded-lg overflow-hidden shadow-lg">
                            <img src={collage[0]} alt="Collage 1" className="w-full h-full object-cover" />
                        </div>
                    )}
                    {/* Top Center (with brushstroke) */}
                    {collage[1] && (
                        <div className="absolute left-80 top-0 z-20 w-52 h-60 rounded-lg overflow-hidden shadow-xl">
                            <Brushstroke color="#FFD600" className="absolute -top-7 -left-7 w-56 h-12 z-0" />
                            <img src={collage[1]} alt="Collage 2" className="relative w-full h-full object-cover z-10" />
                        </div>
                    )}
                    {/* Bottom Left (with brushstroke) */}
                    {collage[2] && (
                        <div className="absolute left-0 top-60 z-20 w-80 h-40 rounded-lg overflow-hidden shadow-lg">
                            <Brushstroke color="#7AC142" className="absolute -bottom-6 -left-4 w-44 h-10 z-0" />
                            <img src={collage[2]} alt="Collage 3" className="relative w-full h-full object-cover z-10" />
                        </div>
                    )}
                    {/* Bottom Right (with brushstroke) */}
                    {collage[3] && (
                        <div className="absolute left-80 top-52 z-30 w-60 h-40 rounded-lg overflow-hidden shadow-xl">
                            <Brushstroke color="#FFD600" className="absolute -bottom-6 -right-4 w-48 h-10 z-0" />
                            <img src={collage[3]} alt="Collage 4" className="relative w-full h-full object-cover z-10" />
                        </div>
                    )}
                    {/* Fallback for mobile: stack images */}
                    <div className="lg:hidden grid grid-cols-2 gap-2 w-full">
                        {collage.map((img, i) => (
                            <img key={i} src={img} alt={`Collage ${i + 1}`} className="rounded-lg object-cover w-full h-32" />
                        ))}
                    </div>
                </div>
                {/* Text Section */}
                <div className="w-full lg:w-1/2 flex flex-col items-center justify-center text-center max-w-xl mx-auto">
                    {title && (
                        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
                            {title}
                        </h2>
                    )}
                    {subtitle && (
                        <p className="text-lg font-medium text-muted-foreground mb-8 max-w-lg mx-auto">
                            {subtitle}
                        </p>
                    )}
                    <div className="flex flex-wrap justify-center gap-4 mt-4">
                        {secondary_url && secondary_label && (
                            <Button asChild variant="ghost" size="lg">
                                <a href={secondary_url} aria-label={secondary_label}>
                                    {secondary_label}
                                </a>
                            </Button>
                        )}
                        {primary_url && primary_label && (
                            <Button >
                                <a href={primary_url} aria-label={primary_label}>
                                    {primary_label}
                                </a>
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceWithLeftImages;
    