// components/FooterSkeleton.tsx

import { Skeleton } from "@/components/ui/skeleton";

export function FooterSkeleton() {
  return (
    <footer className="border-t bg-background py-8 mt-16">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        {/* Link groups */}
        <div className="md:col-span-2 grid grid-cols-2 gap-8">
          {[...Array(2)].map((_, groupIndex) => (
            <div key={groupIndex}>
              <Skeleton className="h-4 w-24 mb-2" />
              <ul className="space-y-2">
                {[...Array(4)].map((_, itemIndex) => (
                  <Skeleton key={itemIndex} className="h-3 w-32" />
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social icons */}
        <div className="flex md:justify-end items-start space-x-4">
          {[...Array(5)].map((_, index) => (
            <Skeleton key={index} className="h-5 w-5 rounded-full" />
          ))}
        </div>
      </div>

      <div className="mt-8 text-center">
        <Skeleton className="h-3 w-40 mx-auto" />
      </div>
    </footer>
  );
}
