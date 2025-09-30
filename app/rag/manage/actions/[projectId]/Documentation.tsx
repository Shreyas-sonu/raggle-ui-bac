
import React from 'react'
import { FileTextIcon } from "@radix-ui/react-icons";


const ReactJSDocumentation = () =>{
    return (
        <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg">
        <h1 className="text-3xl font-bold mb-4 flex items-center">
          <FileTextIcon className="w-8 h-8 text-blue-500 mr-2" />
          Installation Guide: ReactJS
        </h1>
        <p className="text-gray-700 mb-6">
          This guide will walk you through the installation and usage of the{" "}
          <code>@radix-ui/react-icons</code> library in your React or Next.js
          project.
        </p>
  
        {/* Step 1 */}
        <h2 className="text-xl font-semibold mb-2">Step 1: Install the Library</h2>
        <p className="text-gray-700 mb-4">
          Run the following command to install <code>@radix-ui/react-icons</code>{" "}
          via npm or yarn.
        </p>
        <div className="bg-gray-100 rounded p-4 mb-6">
          <code className="block text-gray-800">
            npm install @radix-ui/react-icons
          </code>
          <span className="block text-gray-600 my-2 text-center">OR</span>
          <code className="block text-gray-800">
            yarn add @radix-ui/react-icons
          </code>
        </div>
  
        {/* Step 2 */}
        <h2 className="text-xl font-semibold mb-2">
          Step 2: Import and Use an Icon
        </h2>
        <p className="text-gray-700 mb-4">
          Import any icon from the library into your component and use it as a
          React component. Here's an example:
        </p>
        <div className="bg-gray-100 rounded p-4 mb-6">
          <pre className="overflow-x-auto text-sm text-gray-800">
            {`import React from "react";
  import { DashboardIcon } from "@radix-ui/react-icons";
  
  const Example = () => {
    return (
      <div>
        <h1>Welcome to the Dashboard</h1>
        <DashboardIcon className="w-6 h-6 text-blue-500" />
      </div>
    );
  };
  
  export default Example;`}
          </pre>
        </div>
  
      
      </div>
    )
}
const Documentation = () => {
  return (
    <ReactJSDocumentation />
  )
}

export default Documentation

