


import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/utils/ModeToggle";
import { useNavigate } from "react-router-dom";



export function HeaderItems() {
  const navigate = useNavigate();

  return (
    <div className="flex h-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-2">
      
        <>
         
           <ModeToggle />
         
         
          <Button variant="default" className=" hover:bg-primary/90" onClick={() => navigate("/donate")}>
            Donate
          </Button>
        </>
      
    
    </div>
  );
}

export default HeaderItems;
