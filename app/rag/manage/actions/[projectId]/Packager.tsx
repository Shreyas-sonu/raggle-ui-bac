
import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { CopyBlock, dracula } from "react-code-blocks";
import { InfoCircledIcon } from '@radix-ui/react-icons';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
 
import { Button } from '@/components/ui/button';
import {DownloadIcon} from '@radix-ui/react-icons';
import Documentation from './Documentation';
import { axiosInstance,useAxiosInterceptor } from '@/lib/axiosInstance';
function MyCodeComponent() {
  const code = `import React, { useState } from 'react';

const ChatWidget = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');

    const sendMessage = async () => {
        if (input.trim() === '') return;

        const userMessage = { sender: 'user', text: input };
        setMessages([...messages, userMessage]);

        try {
            const response = await fetch('https://yourapi.com/chatbot', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message: input }),
            });

            const data = await response.json();
            const botMessage = { sender: 'bot', text: data.response };
            setMessages([...messages, userMessage, botMessage]);
        } catch (error) {
            console.error('Error:', error);
        }

        setInput('');
    };

    return (
        <div style={styles.chatContainer}>
            <div style={styles.chatWindow}>
                {messages.map((msg, index) => (
                    <div key={index} style={msg.sender === 'user' ? styles.userMessage : styles.botMessage}>
                        {msg.sender === 'user' ? 'You: ' : 'Bot: '}
                        {msg.text}
                    </div>
                ))}
            </div>
            <div style={styles.inputContainer}>
                <input
                    style={styles.chatInput}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type a message..."
                />
                <button style={styles.sendButton} onClick={sendMessage}>
                    Send
                </button>
            </div>
        </div>
    );
};

const styles = {
    chatContainer: {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        width: '300px',
    },
    chatWindow: {
        backgroundColor: '#f1f1f1',
        border: '1px solid #ccc',
        padding: '10px',
        height: '300px',
        overflowY: 'auto',
        marginBottom: '10px',
    },
    inputContainer: {
        display: 'flex',
    },
    chatInput: {
        flex: 1,
        padding: '5px',
    },
    sendButton: {
        padding: '5px 10px',
    },
    userMessage: {
        textAlign: 'right',
        margin: '5px 0',
        color: '#007bff',
    },
    botMessage: {
        textAlign: 'left',
        margin: '5px 0',
        color: '#28a745',
    },
};

export default ChatWidget;

  `;

  return (
      <div className="code-container overflow-y-scroll h-4/5">
          <CopyBlock
              text={code}
              language="javascript"
              showLineNumbers={true}
              theme={dracula}
              codeBlock
          />
      </div>
  );
}

const InstallReactJSInstructions = () => {
  return (
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Integrate wihtin your reactjs application shit</DialogTitle>
      <MyCodeComponent />
    </DialogHeader>
  </DialogContent>
  );
}


const PackagerCard = (props:any) => {
  const framework = props.framework
  const ragConfig = props.ragConfig
      useAxiosInterceptor()
    const handleFrameworkDownload = () => {
      if(framework == "reactjs"){
        console.log("shirt2",ragConfig.id)
        axiosInstance.get(`/download/reactjs?${ragConfig.id}`)
      }
    }
    const handleDownload = async (framework: string) => {
      try {
        console.log(framework);
        if (framework === "reactjs") {
          console.log("Downloading for framework:", framework);
    
          // Make the API request with response type 'blob'
          const response = await axiosInstance.get(
            `/download/reactjs?rag_id=${ragConfig.ragConfig.id}`,
            {
              responseType: "blob", // Ensures the response is handled as a binary file
            }
          );
    
          // Create a blob URL and trigger a download
          const url = window.URL.createObjectURL(new Blob([response.data]));
          const link = document.createElement("a");
          link.href = url;
          link.setAttribute("download", "ReactJSIntegration.js"); // Set the filename
          document.body.appendChild(link);
          link.click();
    
          // Clean up the blob URL
          link.parentNode?.removeChild(link);
          window.URL.revokeObjectURL(url);
        }
      } catch (error) {
        console.error("Error downloading the file:", error);
      }
    };
    
    return (
      <div className="rounded-lg p-px bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 shadow-lg">
        <div className="bg-gray-50 p-5 rounded-[calc(0.5rem-1px)]  hover:bg-gray-100 transition duration-300 ">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-semibold text-gray-800">
              {framework.name}
            </h3>
            <div>
              <Dialog>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                  <DialogTrigger asChild>
                   <InfoCircledIcon  className='w-5 h-5 hover:cursor-pointer'/>
                   </DialogTrigger>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Documentaion</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <DialogContent className="sm:max-w-[600px]">
                <Documentation />
                </DialogContent>
              </Dialog>
            </div>
          </div>
          <p className="text-gray-600 mt-2">{framework.description}</p>
          <div 
            className="hover:cursor-pointer bg-shadcn-blue hover:un text-gray-500 font-semibold py-2 border-2 px-4 rounded inline-flex items-center transition-all hover:text-blue-600 hover:border-blue-600"
            onClick={() => handleDownload(framework.framework)}>
            {/* <Dialog>
              <DialogTrigger>Open</DialogTrigger> */}
            {/* <InstallReactJSInstructions /> */}
            {/* </Dialog> */}
            <DownloadIcon className='w-4 h-4 mr-1'/>
            download
            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-blue-600 transform scale-x-0 transition-transform duration-300 origin-bottom-right hover:origin-bottom-left hover:scale-x-100 "></span>{" "}
          </div>
        </div>
      </div>
    );
}

const Packager = (ragConfig:any) => {
  console.log("ragConfig111",ragConfig)
    const frameworks = [
        {
            framework: "reactjs",
            name: "ReactJS",
            description: "ReactJS is a JavaScript library for building user interfaces",
        },
        {
            framework: "vuejs",
            name: "VueJS",
            description: "Vue.js is a progressive framework for building user interfaces",
        },
        {
          framework: "django",
          name: "Django",
          description: "Vue.js is a progressive framework for building user interfaces",
      },
      {
        framework: "dotnet",
        name: ".net",
        description: "Vue.js is a progressive framework for building user interfaces",
    }
    ]
  return (
    <div className='space-y-4 text'><h3>Integrate chatbot</h3>
    <div className="grid grid-cols-2 gap-4">
      {frameworks.map((framework) => <PackagerCard framework={framework} ragConfig={ragConfig} />)}

    </div></div>
    
  )
}

export default Packager

