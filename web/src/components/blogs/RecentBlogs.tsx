import React from "react";
import { useFrappeGetDocList } from "frappe-react-sdk";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import BlogGridSkeleton from "./BlogGridSkeleton"; 
import { Separator } from "../ui/separator";

interface BlogPost {
  name: string;
  title: string;
  blog_intro: string;
  published_on: string;
  blog_category: string;
  route: string;
  meta_image: string;
  type: string;
}

const RecentBlogs: React.FC = () => {
  const { data: blogs, isLoading } = useFrappeGetDocList<BlogPost>("Article", {
    fields: [
      "name",
      "title",
      "blog_intro",
      "published_on",
      "blog_category",
      "route",
      "meta_image",
      "type",
    ],
    filters: [
      ["published", "=", 1],
      // ["type", "=", "Recent"]
  ],
    limit: 6,
    orderBy: {
      field: "published_on",
      order: "desc",
    },
  });

  if (isLoading || !blogs) {
    return (
      <div className="space-y-8">
        <div className="h-8 w-64 bg-gray-200 rounded animate-pulse mx-auto" />
        <BlogGridSkeleton count={5} columns={3} />
      </div>
    );
  }

  const [leftBlogs, ...rightBlogs] = [blogs.slice(0, 2), ...blogs.slice(2)];

  return (
    <div className="container mx-auto px-4 py-12">
       <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "Noto Serif" }}>RECENT NEWS</h2>
       <Separator className="my-4" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Grid Blogs */}
        <div className="lg:col-span-2 grid grid-cols-2 gap-8">
          {leftBlogs.map((blog) => (
            <Link key={blog.name} to={`/web/${blog.route}`} className="group block">
              <div className="flex flex-col gap-6">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={blog.meta_image}
                    alt={blog.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="capitalize text-sm font-medium px-3 py-1.5 bg-primary/10 text-primary rounded-full">
                      {blog.blog_category}
                    </span>
                    <span className="text-sm text-gray-600">
                      {format(new Date(blog.published_on), "MMM dd, yyyy")}
                    </span>
                  </div>
                  <h3
                    className="text-2xl font-semibold group-hover:text-primary transition-colors line-clamp-2"
                    style={{ fontFamily: "Noto Serif" }}
                  >
                    {blog.title}
                  </h3>
                  <p className="text-gray-600 text-lg line-clamp-2">{blog.blog_intro}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Right Column - List Blogs */}
        <div className="space-y-6">
          {rightBlogs.map((blog) => (
            <Link key={blog.name} to={`/web/${blog.route}`} className="group block">
              <div className="flex gap-4">
                <div className="relative w-24 h-24 flex-shrink-0 overflow-hidden">
                  <img
                    src={blog.meta_image}
                    alt={blog.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="capitalize text-xs font-medium px-2 py-1 bg-primary/10 text-primary rounded-full">
                      {blog.blog_category}
                    </span>
                    <span className="text-xs text-gray-600">
                      {format(new Date(blog.published_on), "MMM dd, yyyy")}
                    </span>
                  </div>
                  <h3
                    className="text-lg font-semibold group-hover:text-primary transition-colors line-clamp-2"
                    style={{ fontFamily: "Noto Serif" }}
                  >
                    {blog.title}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecentBlogs;