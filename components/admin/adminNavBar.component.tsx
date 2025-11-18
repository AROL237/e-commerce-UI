import { Settings } from "lucide-react";
import React from "react";

export default function AdminNavBarComponent() {
  return (
    <div className="py-5 px-10 border-b bg-accent w-full">
      <div className="flex flex-row-reverse ">
        <Settings />
      </div>
    </div>
  );
}
