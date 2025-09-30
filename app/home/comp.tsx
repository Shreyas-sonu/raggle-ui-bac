

import { ChatBubbleIcon, ArrowRightIcon } from "@radix-ui/react-icons";
import { Description } from "@radix-ui/react-toast";
import { describe } from "node:test";
import Link from "next/link";
// components/Navbar.js
function NavBar() {
  return (
    <nav className="mx-4 md:mx-40 my-4  rounded-full border border-black">
      <div className="flex flex-row">
        <div className="flex flex-row flexitems-center py-4 font-bold text-2xl ml-4">
          <ChatBubbleIcon className="w-7 h-7 mt-1 mr-2" />
          AI-KAP
        </div>
        <div className="flex-grow text-xl font-normal ml-8 mt-1">
          <div className="flex justify-left items-center py-4">
            <ul className="flex space-x-12">
              <li>
                <a href="#" className="text-gray-800 hover:text-blue-600 ">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-800 hover:text-blue-600 ">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-800 hover:text-blue-600 ">
                  Services
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-800 hover:text-blue-600 ">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-row">
          <div className="flex flex-row flexitems-center py-4 text-l font-semibold  space-x-2 mr-8">
            <Link href="/auth/signin">
              <div className="rounded-full bg-gray-400 px-6 py-2 hover:cursor-pointer">
                Log In{" "}
              </div>
            </Link>

            <Link href="/auth/signin">
              <div className="rounded-full bg-black px-6 py-2 text-white hover:cursor-pointer">
                Get Started!
              </div>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

const MainBlock = () => {
  return (
    <div className="mx-40 tracking-normal">
      <h1 className="text-[80px] font-semibold mt-28 ">
        The easiest way to build effective AI chatbot.
      </h1>
      <div className="text-2xl tracking-wider text-gray-600">
        Build advanced AI chatbots visually in minutes, powered by GPT and
        Ollama. Add to any website to automate customer support, lead
        generation, sales, and more. Without any coding.
      </div>
      <div>
        <Link href="/auth/signin">
          <div className="flex items-center px-10 py-4 bg-black text-white w-fit rounded-full mt-4 font-bold text-lg hover:cursor-pointer">
            <span className="mr-2">START FOR FREE !!</span>
            <ArrowRightIcon className="w-6 h-6 font-bold" />
          </div>
        </Link>
      </div>
    </div>
  );
};

const FeaturesBlock = () => {
  return (
    <div className="mt-20">
      <div className="border bg-sky-300 w-fit px-4 py-2 text-blue-800 rounded-full text-sm border-blue-400">
        ENHANCED CUSTOMER EXPERIENCE
      </div>
      <div className="mt-8 text-5xl font-bold leading-snug">
        Powerful features that turn visitors into <br />
        customers
      </div>
      <div className="mt-6 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 md:auto-rows-min">
        {[
          {
            title: "Multilingual AI",
            description:
              "With over 85 languages supported, the AI can communicate with users in any language automatically.",
            icon: (
              <svg
                className="stroke-gray-500"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m5 8 6 6"></path>
                <path d="m4 14 6-6 2-3"></path>
                <path d="M2 5h12"></path>
                <path d="M7 2h1"></path>
                <path d="m22 22-5-10-5 10"></path>
                <path d="M14 18h6"></path>
              </svg>
            ),
          },
          {
            title: "Accurate Answers",
            description:
              "With features like Fine-tuning and Training, the AI delivers precise and accurate responses that address the user's concerns.",
            icon: (
              <svg
                className="stroke-gray-500"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 3H2v15h7c1.7 0 3 1.3 3 3V7c0-2.2-1.8-4-4-4Z"></path>
                <path d="m16 12 2 2 4-4"></path>
                <path d="M22 6V3h-6c-2.2 0-4 1.8-4 4v14c0-1.7 1.3-3 3-3h7v-2.3"></path>
              </svg>
            ),
          },
          {
            title: "Monitor Conversations",
            description:
              "Get insights into what your customers are looking for and how the chatbot is performing.",
            icon: (
              <svg
                className="stroke-gray-500"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2z"></path>
                <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"></path>
              </svg>
            ),
          },
          {
            title: "Privacy & Security",
            description:
              "Your data is stored securely and is never shared with third parties.",
            icon: (
              <svg
                className="stroke-gray-500"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15.686 15A14.5 14.5 0 0 1 12 22a14.5 14.5 0 0 1 0-20 10 10 0 1 0 9.542 13"></path>
                <path d="M2 12h8.5"></path>
                <path d="M20 6V4a2 2 0 1 0-4 0v2"></path>
                <rect width="8" height="5" x="14" y="6" rx="1"></rect>
              </svg>
            ),
          },
          {
            title: "Multiple AI Models",
            description:
              "Choose from a variety of AI models, such as GPT-3.5, GPT-4, and Claude 3, to power your chatbot.",
            icon: (
              <svg
                className="stroke-gray-500"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22v-9"></path>
                <path d="M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z"></path>
                <path d="M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13"></path>
                <path d="M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z"></path>
              </svg>
            ),
          },
          {
            title: "Integrations",
            description:
              "Connect your chatbot with your favorite tools and services, such as Zapier.",
            icon: (
              <svg
                className="stroke-gray-500"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z"></path>
                <path d="m2 22 3-3"></path>
                <path d="M7.5 13.5 10 11"></path>
                <path d="M10.5 16.5 13 14"></path>
                <path d="m18 3-4 4h6l-4 4"></path>
              </svg>
            ),
          },
          {
            title: "Scalable",
            description:
              "Grow your business with a chatbot that can handle any number of users.",
            icon: (
              <svg
                className="stroke-gray-500"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                <polyline points="16 7 22 7 22 13"></polyline>
              </svg>
            ),
          },
          {
            title: "Conversational AI",
            description:
              "Delivers a conversational experience that mimics human interaction.",
            icon: (
              <svg
                className="stroke-gray-500"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 20h9"></path>
                <path d="m16.5 3-4.5 7H22L16.5 3Z"></path>
                <path d="M2.5 6a7.5 7.5 0 0 0 0 15h4l6-7H4"></path>
              </svg>
            ),
          },
          {
            title: "Add to any website",
            description:
              "Easily add the chatbot to any website with a simple code snippet.",
            icon: (
              <svg
                className="stroke-gray-500"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M13 10H3"></path>
                <path d="M17 4H3"></path>
                <path d="M7 16h10"></path>
                <path d="m17 20 4-4-4-4"></path>
              </svg>
            ),
          },
        ].map((item, index) => (
          <div key={index} className="w-full">
            <div className="p-3 rounded-xl bg-gray-100 inline-block">
              {item.icon}
            </div>
            <h3 className="font-medium text-xl mt-1">{item.title}</h3>
            <p className="text-gray-600 mt-3 text-lg">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10">
      <div className="content-padding-x max-w-7xl mx-auto">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
          {/* Product Section */}
          <div>
            <div className="font-semibold text-lg">Product</div>
            <div className="mt-3">
              {[
                { href: "/pricing", label: "Pricing" },
                { href: "/integrations", label: "Integrations" },
                {
                  href: "https://www.g2.com/products/chatling/reviews",
                  label: "Reviews",
                },
                { href: "/register", label: "Sign Up" },
                { href: "/login", label: "Login" },
              ].map(({ href, label }) => (
                <div key={label} className="mt-2">
                  <Link href={href}>
                    <div className="hover:underline text-gray-400">{label}</div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div>
            <div className="text-lg font-bold">
              Got questions? Drop us a line at{" "}
              <a href="mailto:support@chatling.ai" className="text-orange-300">
                support@emailid.here
              </a>
            </div>
            <div className="flex items-center mt-5">
              {/* Example Logo/Icons */}
              <a href="/eu-data-protection">
                <svg
                  width="75"
                  height="75"
                  viewBox="0 0 501 501"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* SVG Content Here */}
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

const CreateChatBotBlock = () => {
  return (
    <div className="mt-20 bg-blue-700 text-white py-36 px-20 rounded-t-3xl">
      <div className="text-4xl font-bold ">
        Starting with AI-KAP is fast, free, and simple.
      </div>
      <Link href="/auth/signin">
      <div className="flex items-center px-10 py-4 bg-black text-white w-fit rounded-full mt-8 font-bold text-lg hover:cursor-pointer">
        <span className="mr-2">Create Your Chatbot !!</span>
        <ArrowRightIcon className="w-6 h-6 font-bold" />
      </div>
      </Link>
    </div>
  );
};
export { NavBar, MainBlock, FeaturesBlock, Footer, CreateChatBotBlock };

