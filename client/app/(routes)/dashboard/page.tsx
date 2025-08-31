"use client";
import { Button } from "@/components/ui/button";
import { useUser } from "@clerk/nextjs";
import React from "react";
import EmptyState from "./EmptyState";
import CreateInterviewDialog from "./CreateInterviewDialog";

const Dashboard = () => {
  const { user } = useUser();
  const [interviews, setInterviews] = React.useState<any[]>([]);
  return (
    <div className="py-20 px-10 md:px-28 lg:px-44 xl:px-56">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-lg text-gray-500 mb-2">My Dashboard</h2>
          <h2 className="text-3xl font-bold mb-5">Welcome, {user?.fullName}</h2>
        </div>

        <CreateInterviewDialog />
        {/* <Button size={"lg"}>Create Interview</Button> */}
      </div>

      {interviews.length === 0 && <EmptyState />}
    </div>
  );
};

export default Dashboard;
