import { Button } from "@/components/ui/button";
import React from "react";
import CreateInterviewDialog from "./CreateInterviewDialog";
// If using Next.js, uncomment the next line and comment out the <img> below
// import Image from 'next/image'

const EmptyState = () => {
  return (
    <div className="mt-14 flex flex-col items-center justify-center gap-5 border border-dashed border-gray-300 p-10 border-2 rounded-2xl bg-gray-50">
      <img src={"/interview.png"} alt="emptyState" width={130} height={130} />
      {/* If using Next.js, use: <Image src="/interview.png" alt="emptyState" width={400} height={300} /> */}
      <h2 className="mt-2 text-lg text-gray-500">
        You do not have any Interview created
      </h2>

      <CreateInterviewDialog />
    </div>
  );
};

export default EmptyState;
