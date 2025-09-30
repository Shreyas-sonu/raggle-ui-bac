
import React from "react";
import { ArrowUpIcon, StopIcon } from "@radix-ui/react-icons";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import NavBar from "./NavBar";
import { useSession } from "next-auth/react";
import { chatResponse } from "@/lib/services/chatbots";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm"; // Enables tables, footnotes, etc.

interface MessageProps {
  role: "user" | "bot";
  content: string;
}

const UserMessage = ({ content }: { content: string }) => {
  return (
    <div className="mx-16 flex flex-row-reverse my-4">
      <div className="bg-zinc-900 px-4 py-2 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl">
        {content}
      </div>
    </div>
  );
};

const BotMessage = ({
  content,
  loading,
}: {
  content: string;
  loading: boolean;
}) => {
  return (
    <div className="mx-16 my-4">
      <div
        className={`bg-zinc-700 px-4 py-2 rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl ${
          loading ? "animate-pulse" : ""
        }`}
      >
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
      </div>
    </div>
  );
};

const ChatInterface = ({ chatbotId }: { chatbotId: string | number }) => {
  const { data: session } = useSession<any>();
  const [messages, setMessages] = React.useState<MessageProps[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [messageInput, setMessageInput] = React.useState("");

  const waitMessageResponse = () => {
    const messagePayload: MessageProps = {
      role: "user",
      content: messageInput,
    };
    const botResponse: MessageProps = {
      role: "bot",
      content: "...",
    };
    setMessages([...messages, messagePayload, botResponse]);
  };

  const handleMessageSubmit = async () => {
    if (messageInput === "") return;

    setLoading(true);
    waitMessageResponse();

    const res = await chatResponse(session, {
      rag_id: chatbotId,
      messages: messageInput,
    });

    const messagePayload: MessageProps = {
      role: "user",
      content: messageInput,
    };
    const botResponse: MessageProps = {
      role: "bot",
      content: res,
    };
    setMessageInput("");
    setMessages([...messages, messagePayload, botResponse]);
    setLoading(false);
  };

  return (
    <div>
      <div className="grow w-full overflow-y-scroll overflow-x-hidden h-[600px] text-neutral-50">
        {messages.map((message, index) => {
          if (message.role === "user") {
            return <UserMessage key={index} content={message.content} />;
          } else {
            return (
              <BotMessage
                key={index}
                content={message.content}
                loading={loading && index === messages.length - 1}
              />
            );
          }
        })}
      </div>
      <div className="relative my-4 w-full grow px-4">
        <Textarea
          value={messageInput}
          onChange={e => setMessageInput(e.target.value)}
        />
        <div className="absolute mx-4 my-2 bottom-0 right-4">
          <Button onClick={() => handleMessageSubmit()} disabled={loading}>
            {loading ? (
              <div className="animate-pulse">
                <StopIcon />
              </div>
            ) : (
              <ArrowUpIcon />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

const ChatWindow = () => {
  return (
    <div className="relative flex flex-col justify-end h-lvh gap-2">
      <NavBar />
      <ChatInterface chatbotId="" />
    </div>
  );
};

export default ChatWindow;
export { ChatWindow, ChatInterface };

