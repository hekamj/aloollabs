
    interface DetailSectionProps {
            content?: string;

        }
        
    const DetailSection = ({ content }: DetailSectionProps) => {
        return (
            <div className=" mx-auto ">
                 <div className=" mx-auto py-2  px-4 lg:px-8 max-w-screen-md">
    
                    { content && (
                                
                    <div
                    className="prose lg:prose-lg mb-8 mx-auto dark:prose-invert"
                    style={{ fontFamily: "" }}
                    dangerouslySetInnerHTML={{ __html: content }}
                />
                    )}
                    
            </div>
            </div>
        );
    }

    export default DetailSection;
    