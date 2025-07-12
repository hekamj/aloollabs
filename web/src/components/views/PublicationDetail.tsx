import { useParams } from "react-router-dom"
import { useFrappeGetDoc } from "frappe-react-sdk"
import { Button } from "@/components/ui/button"
import { ArrowDown, Eye } from 'lucide-react';
import Breadcrumbs from "@/utils/Breadcrumbs";
import { Helmet } from "react-helmet";

type Resource = {
  name: string
  title: string
  route: string
  cover_image?: string
  description?: string
  file?: string
}

const PublicationDetail = () => {
  const { name } = useParams()
  const { data: resource, isLoading, error } = useFrappeGetDoc("Resource", name as string);

  const breadcrumbItems = [
    { label: "Home", path: "/" },
    { label: "Resources", path: "/web/publications" },
    // { label: resource?.name.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ')  },
    { label: resource?.name || "" },  // No path for the current page
  ];

  

  if (isLoading) return <p className="text-center mt-10">Loading...</p>
  if (error) return <p className="text-center text-red-500 mt-10">Error loading publication</p>
  if (!resource) return <p className="text-center mt-10">No publication found.</p>

  return (
    <section className="container mx-auto py-12 px-4 lg:px-8 ">
      <div className="">
          {/* Breadcrumb */}
          <div className=" mx-auto px-4 mb-8 ">
        <Breadcrumbs items={breadcrumbItems} />
        </div>
            {/* Helmet for SEO */}
            <Helmet>
          <title>{resource.title}</title>
          <meta name="description" content={resource.description} />
          <meta property="og:image" content={resource.cover_image} />
        </Helmet>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3  mx-auto items-start">
          {/* Left column: cover, title, buttons */}
          <div className="flex flex-col gap-4 ">
            {resource.cover_image ? (
              <img
                src={resource.cover_image}
                alt={resource.title}
                className="rounded-md w-110 bg-accent box-border shadow-md object-cover h-[400px]"
              />
            ) : (
              <div className="h-64 w-full bg-gray-100 rounded-md flex items-center justify-center text-muted-foreground">
                No Image Available
              </div>
            )}
            {/* <h3 className="text-lg font-medium text-muted-foreground">
              {resource.title}
            </h3> */}
            <div className="flex gap-4">
              {resource.file && (
                <>
                  <a href={resource.file} target="_blank" rel="noopener noreferrer">
                    <Button variant="secondary">View  <Eye size={16} /> </Button>
                  </a>
                  <a href={resource.file} download>
                    <Button>Download   <ArrowDown size={16} /></Button>
                  </a>
                </>
              )}
            </div>
          </div>

          {/* Right column: full title + description */}
          <div className="flex flex-col gap-4">
            <h1 className="text-3xl font-bold">{resource.title}</h1>
            <div className="prose max-w-none text-muted-foreground">
              <p>{resource.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PublicationDetail