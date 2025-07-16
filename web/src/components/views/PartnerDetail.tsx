import { useParams } from "react-router-dom";
import { useFrappeGetDoc } from "frappe-react-sdk";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/extensions/Separator";
import { PartnerPrograms } from "../sections/PartnerPrograms";

export default function PartnerDetail() {
  const { name } = useParams();
  const { data: partner, isLoading, error } = useFrappeGetDoc("Partner", name as string);

  if (isLoading) {
    return <Skeleton className="h-64 w-full rounded-xl" />;
  }

  if (error || !partner) {
    return <p className="text-red-500 text-center mt-8">Partner not found.</p>;
  }

  return (
    <div className="w-full">
      {/* Cover Image */}
      <div className="relative h-64 w-full bg-gray-100 overflow-hidden">
        <img
          src={partner.cover_image || "/placeholder.jpg"}
          alt={partner.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Profile Info */}
      <div className="relative -mt-16 flex flex-col items-center justify-center text-center px-4">
        {partner.logo && (
          <div className="h-32 w-32 rounded-full overflow-hidden border-4 border-white shadow-md bg-white">
            <img
              src={partner.logo}
              alt={partner.title}
              className="object-contain w-full h-full p-2"
            />
          </div>
        )}
        <h1 className="mt-4 text-2xl sm:text-3xl font-bold text-foreground">{partner.partner_name}</h1>
      </div>

      {/* About Section */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {partner.about && (
          <div
            className="prose dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: partner.about }}
          />
        )}
      </div>

      <Separator label={<span className="px-2">Programs</span>} gradient />

      {/* Programs for this Partner */}
      <div className="max-w-6xl mx-auto px-4 py-10">
        <PartnerPrograms partner={partner.name} />
      </div>
    </div>
  );
}
