import { useFrappeGetDocList } from "frappe-react-sdk";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "react-router-dom";

interface PartnerProgramsProps {
  partner: string;
}

export const PartnerPrograms = ({ partner }: PartnerProgramsProps) => {
  const { data, isLoading, error } = useFrappeGetDocList("Program", {
    fields: ["name", "title", "description", "cover_image", "route", "partner"],
    filters: [["partner", "=", partner], ["published", "=", 1]],
    orderBy: {
      field: "creation",
      order: "desc",
    },
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-64 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (error || !data || data.length === 0) {
    return <p className="text-muted-foreground text-center">No programs found for this partner.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {data.map((program) => (
        <Link key={program.name} to={`/web/programs/${program.name}`} className="group">
          <Card className="transition hover:shadow-md">
            <CardContent className="p-0">
              <div className="h-40 bg-gray-100 overflow-hidden rounded-t-md">
                <img
                  src={program.cover_image || "/placeholder.jpg"}
                  alt={program.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-foreground">{program.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {program.description}
                </p>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
};
