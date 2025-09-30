"use client"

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
    <div className='text-sm'>
        <MyCodeComponent />
    </div>
      

  );
}

export default InstallReactJSInstructions;

