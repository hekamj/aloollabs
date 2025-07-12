// types.ts

export interface WebsiteTopBarItem {
    /** Label shown in the nav */
    label: string;
  
    /** Optional route (e.g., "/about", "/programs/education") */
    route?: string;
    url?: string;
  
    /** Used to group items under a parent dropdown */
    parent_label?: string;
  
    /** Optional target (_blank, etc) */
    target?: string;
  
    /** Optional flag to hide from navbar */
    hidden?: number;
  
    /** Frappe ID (rowname) for internal use */
    name?: string;
  
    /** Optional children if pre-structured (not from Frappe) */
    items?: WebsiteTopBarItem[];
  }
  