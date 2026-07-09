"use client";

import React, { useEffect } from "react";

const WorkflowUI = ({ workflowId, initialNodeSchemas, initialWorkflowData }) => {
  useEffect(() => {
    sessionStorage.setItem("fromWorkflowBuilder", "true");
  }, []);

  return (
    <div className="w-full h-full bg-black flex items-center justify-center">
      <div className="text-center text-white">
        <h1 className="text-2xl font-bold mb-4">Workflow Builder</h1>
        <p className="text-gray-400">The WorkflowBuilder component from the workflow-builder package is not available.</p>
        <p className="text-gray-400 text-sm mt-2">Please build the workflow-builder package from packages/Vibe-Workflow/packages/workflow-builder/</p>
      </div>
    </div>
  );
};

export default WorkflowUI;
