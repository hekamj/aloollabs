import React from "react";
import { Skeleton } from "../ui/skeleton";

interface BlogGridSkeletonProps {
  count?: number;
  columns?: 1 | 2 | 3 | 4;
}

const BlogGridSkeleton: React.FC<BlogGridSkeletonProps> = ({
  count = 6,
  columns = 3,
}) => {
  return (
    <div
      className={`grid grid-cols-1 ${
        columns === 2
          ? "md:grid-cols-2"
          : columns === 3
          ? "md:grid-cols-2 lg:grid-cols-3"
          : columns === 4
          ? "md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          : ""
      } gap-6`}
    >
      {Array(count)
        .fill(null)
        .map((_, index) => (
          <div
            key={index}
            className="rounded-lg overflow-hidden bg-white border border-gray-100"
          >
            {/* Image skeleton */}
            <Skeleton className="w-full aspect-video" />
            
            <div className="p-6 space-y-4">
              {/* Category badge skeleton */}
              <Skeleton className="h-6 w-24" />
              
              {/* Title skeleton */}
              <div className="space-y-2">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-6 w-1/2" />
              </div>
              
              {/* Description skeleton */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
              
              {/* Author and date skeleton */}
              <div className="flex justify-between items-center pt-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-32" />
              </div>
            </div>
          </div>
        ))}
    </div>
  );
};

export default BlogGridSkeleton;
