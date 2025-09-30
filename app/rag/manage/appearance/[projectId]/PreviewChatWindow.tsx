
import React, { useState } from 'react';
import { ChatBubbleIcon, PersonIcon, ArrowRightIcon } from '@radix-ui/react-icons';

interface Props {
  theme: 'dark' | 'light' | 'blue' | 'red';
  position: 'bottom-right' | 'bottom-left';
  size: 'small' | 'medium' | 'large';
}

const PreviewChatWindow = ({ appearance }: { appearance: Props }) => {
  const { theme, position, size } = appearance;
  const [messages, setMessages] = useState<{ sender: 'user' | 'bot'; text: string }[]>([
    { sender: 'bot', text: 'Hello! How can I help you today?' },
    { sender: 'user', text: "Tell me about yourself!" },
    { sender: 'bot', text: "I'm AI-KAP!! I make chatbots" },
  ]);
  const [inputMessage, setInputMessage] = useState('');

  // Theme-specific bubble colors
  const bubbleColors = {
    dark: {
      bot: 'bg-gray-700 text-white',
      user: 'bg-gray-900 text-white',
    },
    light: {
      bot: 'bg-gray-200 text-black',
      user: 'bg-gray-400 text-black',
    },
    blue: {
      bot: 'bg-blue-400 text-white',
      user: 'bg-blue-600 text-white',
    },
    red: {
      bot: 'bg-red-400 text-white',
      user: 'bg-red-600 text-white',
    },
  };

  // const sizeClasses = {
  //   small: 'w-64 h-80 p-4',  
  //   medium: 'w-80 h-96 p-5', 
  //   large: 'w-96 h-[32rem] p-6', 
  // };
  const sizeClasses = {
    small: 'w-96 h-[32rem] p-6',  
    medium: 'w-[32rem] h-[48rem] p-5', 
    large: 'w-[44rem] h-[60rem] p-6', 
  };

  const positionClasses = {
    'bottom-right': 'fixed bottom-4 right-4',
    'bottom-left': 'fixed bottom-4 left-4',
  };

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      setMessages((prevMessages) => [
        ...prevMessages,
        { sender: 'user', text: inputMessage },
        { sender: 'bot', text: 'I’m here to help! Let me know what you need assistance with.' },
      ]);
      setInputMessage('');
    }
  };

  return (
    <div
      className={`rounded-lg shadow-lg flex flex-col ${bubbleColors[theme].bot} ${sizeClasses[size]}`}
    >
      {/* Header Bar */}
      <div className="flex items-center justify-between p-2 border-b border-gray-300">
        <div className="flex items-center space-x-2">
          <ChatBubbleIcon className="w-6 h-6 text-current" />
          <span className="font-semibold">Chatbot</span>
        </div>
      </div>

      {/* Chat Messages */}
      <div
        className="flex-1 overflow-y-auto p-2 space-y-4"
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: theme === 'dark' ? '#4A5568 #2D3748' : '#A0AEC0 #E2E8F0',
        }}
      >
        {messages.map((message, index) => (
          <div key={index} className={`flex ${message.sender === 'user' ? 'justify-end' : 'items-start'} space-x-2 text-sm`}>
            {message.sender === 'bot' && (
              <div className="bg-gray-300 rounded-full p-1">
                <PersonIcon className="w-5 h-5 text-gray-600" />
              </div>
            )}
            <div
              className={`p-2 rounded-lg inline-block ${
                message.sender === 'user' ? bubbleColors[theme].user : bubbleColors[theme].bot
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input Field */}
      <div className="p-2 border-t border-gray-300 flex items-center space-x-2">
        <input
          type="text"
          placeholder="Type a message..."
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          className="w-full p-2 rounded-md outline-none bg-gray-100 text-black"
        />
        <button onClick={handleSendMessage} className="p-2 bg-blue-600 rounded-md text-white">
          <ArrowRightIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default PreviewChatWindow;


