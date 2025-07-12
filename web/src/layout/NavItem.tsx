import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";



export function NavItems() {


    return (
      <div className="flex items-center gap-4">
        <Button variant="ghost" asChild>
          <Link to="/login">Login</Link>
        </Button>
        <Button variant="default" asChild>
          <Link to="/web/donate">Donate</Link>
        </Button>
      </div>
    );
  }




export default NavItems;