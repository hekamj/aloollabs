import { useParams } from "react-router-dom";
import { useFrappeGetDoc } from "frappe-react-sdk";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ImageGallery } from "@/components/sections/ImageGallery";
import { Separator } from "../extensions/Separator";

export default function ProgramDetailPage() {
  const { name } = useParams();
  const { data: program, isLoading, error } = useFrappeGetDoc("Program", name as string);

  if (isLoading) {
    return (
      <div className="p-6 max-w-4xl mx-auto space-y-4">
        <Skeleton className="h-64 w-full rounded-xl" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    );
  }

  if (error || !program) {
    return <p className="text-red-500 text-center mt-20">Program not found.</p>;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-10">
      {/* Cover Image */}
      {program.cover_image && (
        <div className="w-full overflow-hidden rounded-xl aspect-[16/9] bg-muted">
          <img
            src={program.cover_image}
            alt={program.title}
            className="w-full h-full object-cover rounded-xl"
          />
        </div>
      )}
{/* Meta Info */}
<div className="flex flex-wrap gap-3 text-sm">
        <Badge variant="secondary">Sector: {program.sector}</Badge>
        {program.location && <Badge variant="outline">Location: {program.location}</Badge>}
        {program.start_date && (
          <Badge variant="outline">
            Start Date: {format(new Date(program.start_date), "PPP")}
          </Badge>
        )}
      </div>
      {/* Title + Description */}
      <div className="mt-4">
        <h1 className="text-4xl font-bold leading-tight tracking-tight mb-2">
          {program.title}
        </h1>
        <p className="text-lg text-muted-foreground">{program.description}</p>
      </div>

      {program.about && (
        <div className="prose max-w-none prose-muted prose-headings:scroll-mt-20 dark:prose-invert">
          <h2>About the Program</h2>
          <div
            dangerouslySetInnerHTML={{ __html: program.about }}
          />
        </div>
      )}
    {/* <div className="max-w-6xl p-3  mx-auto">
      { program.about && (
                           
        <div
        className="prose lg:prose-md mb-8 mx-auto dark:prose-invert"
        
        style={{ fontFamily: " " }}
        dangerouslySetInnerHTML={{ __html: program.about }}
    />
        )}
</div> */}

      {/* Partner Info */}
      {( program.logo) && (
        <div className="flex items-center gap-4 ">
          {program.logo && (
            <img
              src={program.logo}
              alt={program.partner_name || "Partner Logo"}
              className="w-32 h-32 object-contain"
            />
          )}
    
        </div>
      )}
      
      {/* Image Gallery */}
      {program.images && program.images.length > 0 && (
        <div>
          <ImageGallery images={program.images} />
        </div>
      )}
    </div>
  );
}
