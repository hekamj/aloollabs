import { useFrappeGetDocList } from "frappe-react-sdk"
import { FileText, Play, Code, BookOpen, Download, File } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "../ui/separator"

// Define TypeScript interface for your Resource doctype
interface Resource {
  name: string
  title: string
  route?: string
  cover_image?: string
  description?: string
  published: boolean
  type: "Publication" | "Video" | "Code" | "Document" | "Other"
  file?: string
}

const getIconForType = (type: Resource['type']) => {
  switch(type) {
    case 'Publication': return <BookOpen className="size-4" strokeWidth={1} />
    case 'Video': return <Play className="size-4" strokeWidth={1} />
    case 'Code': return <Code className="size-4" strokeWidth={1} />
    case 'Document': return <FileText className="size-4" strokeWidth={1} />
    default: return <File className="size-4" strokeWidth={1} />
  }
}

export const Publication = () => {
  // Fetch only published resources
  const { data: resources, isLoading } = useFrappeGetDocList<Resource>("Resource", {
    fields: ["name", "title", "route", "cover_image", "description", "type", "file"],
    filters: [["published", "=", 1]],
    limit: 100,
    orderBy: { field: 'creation', order: 'desc' }
  })

  return (
    <section className="py-12">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Resources & Publications
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Explore our collection of technical resources and publications
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-4 w-4" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6 mt-2" />
                  </CardContent>
                  <CardFooter>
                    <Skeleton className="h-40 w-full" />
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {resources?.map((resource) => (
                <Card key={resource.name} className="h-full  flex flex-col">
                        <a
              key={resource.name}
              href={`/web/resources/${resource.name}`}
              // className="group block focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-xl"
            >
                  <CardHeader className="pb-2 flex items-center">
                    {getIconForType(resource.type)}
                    <h3 className="text-lg font-semibold mb-2">{resource.title}</h3>
                  </CardHeader>
                    <Separator/>
                  
                  <CardContent className="flex-1">
                   
                    {/* <p className="text-muted-foreground text-sm line-clamp-3">
                      {resource.description || 'No description available'}
                    </p> */}
                  </CardContent>
                  <CardFooter className="p-0">
                    {resource.cover_image ? (
                      <img
                        src={resource.cover_image}
                        alt={resource.title}
                        className="w-full h-60 object-cover rounded-b-md"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-40 bg-muted rounded-b-md flex items-center justify-center">
                        <Download className="size-8 text-primary" />
                      </div>
                    )}
                  </CardFooter>
                  </a>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Publication