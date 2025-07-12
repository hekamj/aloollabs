import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useFrappeGetDocList } from "frappe-react-sdk";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { Badge } from "../ui/badge";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationLink,
  PaginationNext,
} from "../ui/pagination";
import BlogGridSkeleton from "./BlogGridSkeleton";

interface BlogPost {
  name: string;
  title: string;
  blog_intro: string;
  published_on: string;
  blog_category: string;
  route: string;
  meta_image: string;
  meta_title: string;
  meta_description: string;
  blogger: string;

}

const BlogsByCategory: React.FC = () => {
  const { categoryname } = useParams<{ categoryname: string }>();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Fetch blog posts for the specific category
  const {
    data: blogData,
    error,
    isLoading,
  } = useFrappeGetDocList<BlogPost>("Blog Post", {
    fields: [
      "name",
      "title",
      "blog_intro",
      "published_on",
      "blog_category",
      "route",
      "meta_image",
      "meta_title",
      "meta_description",
      "blogger",
    
    ],
    filters: [
      ["published", "=", 1],
      ...(categoryname !== "recents" ? [["blog_category", "=", categoryname]] : []),
    ],
    orderBy: {
      field: "published_on",
      order: "desc",
    },
    limit: itemsPerPage,
    limit_start: (currentPage - 1) * itemsPerPage,
  });

  // Get total count of blogs for pagination
  const { data: totalCount } = useFrappeGetDocList<BlogPost>("Blog Post", {
    fields: ["name"],
    filters: [
      ["published", "=", 1],
      ...(categoryname !== "recents" ? [["blog_category", "=", categoryname]] : []),
    ],
  });

  const totalPages = totalCount ? Math.ceil(totalCount.length / itemsPerPage) : 1;

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-28">
        <div className="text-center mb-8">
          <div className="h-8 w-64 bg-gray-200 rounded animate-pulse mx-auto mb-4" />
          <div className="h-4 w-96 bg-gray-200 rounded animate-pulse mx-auto" />
        </div>
        <BlogGridSkeleton count={12} columns={3} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500">
        Error loading blogs: {error.message}
      </div>
    );
  }

  if (!blogData || blogData.length === 0) {
    return (
      <div className="text-center py-28">
        <h2 className="text-2xl font-semibold mb-4">
          {categoryname ? `${categoryname} Blogs` : "Category Not Found"}
        </h2>
        <p>No blogs found in this category.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-28">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2 capitalize">
          {categoryname === "recents" ? "Recent Blogs" : `${categoryname} Blogs`}
        </h1>
        <p className="text-gray-600">
          {categoryname === "recents"
            ? "Explore our latest articles across all categories"
            : `Explore our collection of ${categoryname.toLowerCase()} related articles`}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogData.map((blog) => (
          <Link
            key={blog.name}
            to={`/web/${blog.route}`}
            className="group hover:shadow-lg transition-shadow duration-300 rounded-lg overflow-hidden bg-white"
          >
            <div className="aspect-video relative overflow-hidden">
              <img
                src={blog.meta_image}
                alt={blog.title}
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-6">
              <Badge variant="outline" className="mb-2 capitalize">
                {blog.blog_category}
              </Badge>
              <h2 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors "  style={{ fontFamily: "Noto Serif" }}>
                {blog.title}
              </h2>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2"  style={{ fontFamily: "Noto Serif" }}>
                {blog.blog_intro}
              </p>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>{blog.blogger}</span>
                <span>
                  {format(new Date(blog.published_on), "MMM d, yyyy")}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <hr />
      {totalPages > 1 && (
        <div className="mt-8 cursor-pointer">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                />
              </PaginationItem>
              {[...Array(totalPages)].map((_, index) => (
                <PaginationItem key={index + 1}>
                  <PaginationLink
                    onClick={() => setCurrentPage(index + 1)}
                    isActive={currentPage === index + 1}
                  >
                    {index + 1}
                  </PaginationLink>
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationNext
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
};

export default BlogsByCategory;