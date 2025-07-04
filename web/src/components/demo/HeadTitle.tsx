
interface HeadTitleProps {
    heading?: string;
    subheading?: string;

}

const HeadTitle = ({ heading,subheading }: HeadTitleProps) => {
return (
    <section className="py-8 px-20 ">
      <div className="container">
        <div className="mb-3 grid gap-3 text-center items-center  md:grid-cols-3 md:text-left">

          {heading && (
              <h1 className="text-7xl font-semibold col-span-1 md:col-span-1 text-primary">{heading}</h1>
            )}
            {subheading && (
              <p className="text-2xl text-muted-foreground max-w-4xl  col-span-2 md:col-span-2">{subheading}</p>
            )}
  
        </div>
    </div>
    </section>
);
}

export default HeadTitle;
