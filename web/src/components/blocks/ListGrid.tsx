import { useFrappeGetDocList } from "frappe-react-sdk";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {  ArrowUpRight } from 'lucide-react'; 

export default function ListGrid() {
  const { data, isLoading, error } = useFrappeGetDocList("Sector", {
    fields: ["name", "title", "description", "cover_image"],
    filters: [['published', '=', 1]],
    limit: 12,
    orderBy: {
      field: "creation",
      order: "desc",
    },
  });

  if (error) {
    return <p className="text-red-500">Failed to load sectors.</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Explore Our Sectors</h2>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-52 w-full rounded-lg" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {data?.map((sector) => (
            <Card
              key={sector.name}
              className="group overflow-hidden rounded-lg transition-shadow hover:shadow-md p-0"
            >
              <div className="h-44 w-full overflow-hidden bg-gray-100">
                <img
                  src={sector.cover_image || "/placeholder.jpg"}
                  alt={sector.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-3 space-y-1">
                <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                  {sector.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {sector.description}
                </p>
                <Link to={`/web/sectors/${sector.name}`}>
                  <Button variant="ghost" size="sm" className="mt-2 text-primary group-hover:text-red-900 ">
                    Learn More 
                    <ArrowUpRight className="ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
       {/* <div className="mt-2 flex justify-center sm:mt-8">
          <Button variant="outline" className="w-full max-w-sm" asChild>
            <Link to={`/web/programs`}> Browse All Articles</Link>
          </Button>
        </div> */}
    </div>
  );
}
