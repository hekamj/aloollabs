import React, { useState } from "react";
import { useFrappeGetDocList } from "frappe-react-sdk";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import BlogGridSkeleton from "./BlogGridSkeleton"; 

interface BlogPost {
  name: string;
  title: string;
  blog_intro: string;
  published_on: string;
  blog_category: string;
  route: string;
  meta_image: string;
  featured: number;
}

const BlogTabs: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  
  // Fetch categories
  const { data: categories } = useFrappeGetDocList<{ name: string; title: string }>("Topic", {
    fields: ["name", "title"],
  });

  const { data: blogs, isLoading } = useFrappeGetDocList<BlogPost>("Article", {
    fields: [
      "name",
      "title",
      "blog_intro",
      "published_on",
      "blog_category",
      "route",
      "meta_image",
      "featured",
    ],
    filters: [
      ["published", "=", 1],
      ...(activeCategory !== "All" ? [["blog_category", "=", activeCategory]] : []),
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

  const [mainBlog, ...gridBlogs] = blogs;

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Category Tabs */}
      <div className="flex justify-end border-b border-gray-200 mb-12 ">
        <div className="flex gap-6  mb-[-1px]">
          <button
            onClick={() => setActiveCategory("All")}
            className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 
              ${activeCategory === "All"
                ? "text-primary border-primary font-bold"
                : "border-transparent hover:text-primary"
              }`}
          >
            All
          </button>
          {categories?.map((category) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(category.name)}
              className={`px-4 py-2  text-md font-semibold transition-colors border-b-2
                ${activeCategory === category.name
                  ? "text-primary border-primary font-bold"
                  : "border-transparent hover:text-primary"
                }`}
            >
              {category.title}
            </button>
          ))}
        </div>
      </div>

      {/* <h2 className="text-3xl font-bold mb-8">Featured Posts</h2> */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Main Featured Blog */}
        {mainBlog && (
          <div className="col-span-1">
            <Link to={`/web/${mainBlog.route}`} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden mb-4">
                <img
                  src={mainBlog.meta_image}
                  alt={mainBlog.title}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="capitalize text-sm font-medium px-3 py-1 bg-primary/10 text-primary rounded-full">
                    {mainBlog.blog_category}
                  </span>
                  <span className="text-sm text-gray-600">
                    {format(new Date(mainBlog.published_on), "MMM dd, yyyy")}
                  </span>
                </div>
                <h3
                  className="line-clamp-2 text-4xl font-semibold group-hover:text-primary transition-colors"
                  style={{ fontFamily: "Noto Serif" }}
                >
                  {mainBlog.title}
                </h3>
                <p className="text-gray-600 line-clamp-2" style={{ fontFamily: "Noto Serif" }}>{mainBlog.blog_intro}</p>
              </div>
            </Link>
          </div>
        )}

        {/* Grid Blogs */}
        <div className="col-span-1 grid grid-cols-2 gap-6">
          {gridBlogs.map((blog) => (
            <Link key={blog.name} to={`/web/${blog.route}`} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden  mb-3">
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
                  className="line-clamp-3 text-md font-semibold group-hover:text-primary transition-colors"
                  style={{ fontFamily: "Noto Serif" }}
                >
                  {blog.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogTabs;