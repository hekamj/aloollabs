import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useFrappeGetDocList } from "frappe-react-sdk";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import { Separator } from "../ui/separator";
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

const BlogList: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 9; // Adjust as needed
  const navigate = useNavigate();

  // Fetch blog posts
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
    filters: [["published", "=", 1]],
  });

  useEffect(() => {
    if (blogData) {
      setBlogs(blogData);
      setTotalPages(Math.ceil(blogData.length / itemsPerPage));
    }
  }, [blogData]);

  if (isLoading)
    return (
      <div>
        <Spinner size="large" />
      </div>
    );
  if (error) return <div>Error loading blogs: {JSON.stringify(error)}</div>;

  const paginatedBlogs = blogs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="container mx-auto py-28">
      {/* All Blog Posts Section */}
      <section>
        <h2 className="text-3xl font-bold mb-2">Recent Stories</h2>
        <Separator className=" mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 p-4 mb-12">
          {paginatedBlogs.map((blog, index) => (
            <Link key={blog.name} to={`/web/${blog.route}`} className="group block">
              <div className="relative">
                <img
                  src={blog.meta_image}
                  alt={blog.title}
                  className="w-full h-50 object-cover"
                />
                <div className="p-1">
                  <div className="flex items-center space-x-2 text-sm">
                    <span>{blog.blogger}</span>
                    <span>•</span>
                    <span>
                      {format(new Date(blog.published_on), "MMM dd, yyyy")}
                    </span>
                    <Badge
                      variant="secondary"
                      className="text-primary capitalize mt-2"
                    >
                      {blog.blog_category}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-bold mt-2 line-clamp-3 hover:text-primary">
                    {blog.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                    {blog.blog_intro}
                  </p>
                  {/* <Button
                    variant="link"
                    onClick={() => navigate(`/blog/${blog.blog_category}/${blog.name}`)}
                    className="mt-4 text-primary flex items-center"
                  >
                    Read more &rarr;
                  </Button> */}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
              />
            </PaginationItem>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (page) => (
                <PaginationItem key={page}>
                  <PaginationLink
                    href="#"
                    isActive={currentPage === page}
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </PaginationLink>
                </PaginationItem>
              )
            )}
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={() =>
                  handlePageChange(Math.min(totalPages, currentPage + 1))
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </section>
    </div>
  );
};

export default BlogList;