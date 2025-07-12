import { useFrappeGetDocList } from "frappe-react-sdk";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useState } from "react";


interface ProgramGridProps {
  sector: string;
}

const PAGE_SIZE = 6;

export function ProgramGrid({ sector }: ProgramGridProps) {
  const [page, setPage] = useState(1);

  const { data, isLoading, error } = useFrappeGetDocList("Program", {
    fields: ["name", "title", "description", "cover_image", "route", "sector"],
    filters: [
      ["published", "=", 1],
      ["sector", "=", sector],
    ],
    limit: PAGE_SIZE,
    limit_start: (page - 1) * PAGE_SIZE,
    orderBy: {
      field: "creation",
      order: "desc",
    },
  });

  const hasNextPage = data?.length === PAGE_SIZE;
  const hasPrevPage = page > 1;

  if (error) return <p className="text-red-500">Failed to load programs.</p>;

  return (
    <>
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Array.from({ length: PAGE_SIZE }).map((_, i) => (
            <Skeleton key={i} className="h-64 w-full rounded-xl" />
          ))}
        </div>
      ) : (
        <>
          {/* Program Cards */}
          <div className="max-w-6xl p-6  mx-auto">
          
          <h2 className="text-2xl font-semibold mb-4">Programs in this Sector</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {data?.map((program) => (
              <a
                key={program.name}
                href={`/web/programs/${program.name}`}
                className="group block focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-xl"
              >
                <Card className="overflow-hidden rounded-xl transition-shadow shadow-sm hover:shadow-md">
                  <CardContent className="flex flex-col sm:flex-row gap-4">
                    {/* Image Section */}
                    <div className="relative w-full sm:w-48 flex-shrink-0 h-48 rounded-lg overflow-hidden bg-muted">
                      <img
                        src={program.cover_image || "/placeholder.jpg"}
                        alt={program.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />

                      {program.sector && (
                        <span className="absolute top-2 left-2 bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                          {program.sector}
                        </span>
                      )}
                    </div>

                    {/* Content Section */}
                    <div className="flex flex-col justify-center">
                      <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {program.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {program.description}
                      </p>
                      <Button
                        variant="link"
                        className="px-0 mt-3 w-fit text-primary hover:underline"
                      >
                        Read more →
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>

          <div className="flex justify-between items-center mt-8">
            <Button
              onClick={() => setPage((p) => p - 1)}
              disabled={!hasPrevPage}
              variant="outline"
            >
              Previous
            </Button>
            <span className="text-sm text-muted-foreground">Page {page}</span>
            <Button
              onClick={() => setPage((p) => p + 1)}
              disabled={!hasNextPage}
              variant="outline"
            >
              Next
            </Button>
          </div>
          </div>
        </>
        
      )}
    </>
  );
}
