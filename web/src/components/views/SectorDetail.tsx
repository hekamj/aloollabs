import { useParams } from "react-router-dom";
import { useFrappeGetDoc } from "frappe-react-sdk";
import { Skeleton } from "@/components/ui/skeleton";
import { ProgramGrid } from "@/components/sections/ProgramGrid";
import { SectorStats } from "@/components/sections/SectorStats";
import {Separator} from "../extensions/Separator"

export default function SectorDetail() {
  const { name } = useParams(); // dynamic sector name

  const { data: sector, isLoading, error } = useFrappeGetDoc("Sector", name as string);

  if (isLoading) {
    return <Skeleton className="h-32 w-full" />;
  }

  if (error || !sector) {
    return <p className="text-red-500">Sector not found.</p>;
  }
    // Transform sector.stats (from Frappe child table) to fit SectorStats props
    const stats = (sector.stats || []).map((item: any) => ({
      icon: item.icon,             // string name of the Lucide icon
      label: item.label,
      value: Number(item.value),
      description: item.description,
      color: item.color,
    }));

  return (
    <div className="mx-auto">
      {/* Cover Image */}
      <div className="relative h-64 w-full overflow-hidden  bg-gray-100">
        <img
          src={sector.cover_image || "/placeholder.jpg"}
          alt={sector.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
          <div className="absolute bottom-4 left-0 p-6 w-full">
            <h1 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight tracking-tight drop-shadow-md">
              {sector.title}
            </h1>
          </div>
        </div>
      </div>
      <div className="mb-3">
{stats.length > 0 && <SectorStats stats={stats} />}
</div>
      {/* Sector Details */}
      <div className="max-w-6xl p-3  mx-auto">
      { sector.about && (
                           
        <div
        className="prose lg:prose-md mb-8 mx-auto dark:prose-invert"
        style={{ fontFamily: " " }}
        dangerouslySetInnerHTML={{ __html: sector.about }}
    />
        )}
</div>
<Separator label={<span className="px-2">⏥</span>} gradient />
      
      <ProgramGrid sector={sector.name} />

      
    </div>
    
  );
}
