import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import ResumeUpload from "./ResumeUpload";
import JobDescription from "./JobDescription";

const CreateInterviewDialog = () => {
 
const [formData, setFormData] = useState<any>({});

const onHandleInputChange = (field: string, value: string) => {
  setFormData((prev: any) => ({
    ...prev,
    [field]: value,
  }));
};


  return (
    <Dialog>
      <DialogTrigger>
        <Button>+ Create Interview</Button>
      </DialogTrigger>
      <DialogContent className="min-w-3xl">
        <DialogHeader>
          <DialogTitle>Please submit following details.</DialogTitle>
          {/* <DialogDescription>
            Fill in the required details below.
          </DialogDescription> */}
        </DialogHeader>

        <Tabs defaultValue="resume-upload" className="w-full mt-5">
          <TabsList>
            <TabsTrigger value="resume-upload">Resume Upload</TabsTrigger>
            <TabsTrigger value="job-description">Job Description</TabsTrigger>
          </TabsList>
          <TabsContent value="resume-upload">
            <ResumeUpload />
          </TabsContent>
          <TabsContent value="job-description">
            <JobDescription onHandleInputChange = {onHandleInputChange} />
          </TabsContent>
        </Tabs>

        <DialogFooter className="flex gap-6">
          <DialogClose>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <Button>Submit</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateInterviewDialog;
