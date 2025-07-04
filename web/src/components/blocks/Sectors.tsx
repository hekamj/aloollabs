
   
    import { Button } from "../ui/button";

    interface SectorsProps {
            heading?: string;
        subheading?: string;
        title?: string;
        subtitle?: string;
        primary_label?: string;
        primary_url?: string;

        }
        
    const Sectors = ({ heading, subheading, title, subtitle, primary_label, primary_url }: SectorsProps) => {
        return (
            <div>
    
                    { heading && (
                        <div>
                            <p>{ heading }</p>
                        </div>
                    )}
                    
                    { subheading && (
                        <div>
                            <p>{ subheading }</p>
                        </div>
                    )}
                    
                    { title && (
                        <div>
                            <p>{ title }</p>
                        </div>
                    )}
                    
                    { subtitle && (
                        <div>
                            <p>{ subtitle }</p>
                        </div>
                    )}
                    
                    { primary_url && primary_label && (
                        <a href={ primary_url }>
                            <Button variant="default">{ primary_label }</Button>
                        </a>
                    )}
                
            </div>
        );
    }

    export default Sectors;
    