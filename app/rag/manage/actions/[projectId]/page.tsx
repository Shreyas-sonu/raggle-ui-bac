
import React from "react";
import GeneralNavBar from "@/components/GeneralNavBar";
import RagSideBar from "@/components/RagSideBar";
import Actions from "./Actions";
const ActionsPage = ({ params }: { params: { projectId: number } }) => {
  return (
    <div className="">
      <div className=" sticky top-0 z-50s">
        <GeneralNavBar />
      </div>

      <div className="flex flex-row w-screen">
        <div className="w-80">
          <RagSideBar selectedOption={"actions"} projectId={params.projectId} />
        </div>
        <div className="w-6/12  mx-10 my-4">
          <Actions projectId={params.projectId} />
        </div>
      </div>
    </div>
  );
};

export default ActionsPage;


