import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Send, User, X, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const SMART_RESPONSES: { keywords: string[]; response: string }[] = [
  {
    keywords: [
      "job",
      "vacancy",
      "recruitment",
      "apply",
      "ssc",
      "upsc",
      "railway",
      "bank",
      "ibps",
      "employment",
    ],
    response:
      "\uD83D\uDCBC **Job Updates at NextGen IT Hub**\n\nWe track the latest government and private sector jobs:\n\n\u2022 **Government Jobs**: SSC CGL, UPSC, Railway NTPC, IBPS PO, SBI Clerk and more\n\u2022 **Private Sector**: TCS, Infosys, Wipro, Cognizant for IT professionals\n\nVisit our **Jobs Portal** section for detailed notifications with deadlines, salary info, and direct apply links!\n\nTip: You can filter by Government or Private Sector using the tabs.",
  },
  {
    keywords: [
      "aadhaar",
      "pan",
      "passport",
      "voter",
      "driving",
      "license",
      "document",
      "certificate",
      "id card",
      "birth",
      "caste",
      "income",
      "ration",
    ],
    response:
      "\uD83D\uDCCB **Government Document Assistance**\n\nOur Document Hub guides you through 30+ government documents:\n\n\u2022 Aadhaar Card (New / Update / Lost)\n\u2022 PAN Card (New / Correction)\n\u2022 Passport (Fresh / Renewal / Tatkal)\n\u2022 Voter ID (New / Transfer)\n\u2022 Driving License (Learner / Permanent)\n\u2022 Certificates: Birth, Caste, Income, Marriage\n\u2022 Business: MSME, GST, FSSAI\n\nEach guide includes requirements, step-by-step process, and official portal links. Visit **Gov Docs** section!",
  },
  {
    keywords: [
      "laptop",
      "computer",
      "desktop",
      "product",
      "price",
      "buy",
      "purchase",
      "shop",
      "store",
      "keyboard",
      "mouse",
      "monitor",
      "router",
      "networking",
    ],
    response:
      "\uD83D\uDCBB **Electronics & Computer Store**\n\nAt NextGen IT Hub (Formerly Manash PC World), we offer:\n\n\u2022 **Laptops**: HP Pavilion, Lenovo ThinkPad, Asus ROG Gaming (\u20B945k-\u20B91.15L)\n\u2022 **Desktops**: Dell Inspiron, Intel NUC Mini PC\n\u2022 **Accessories**: Monitors, Keyboards, Mice, Printers\n\u2022 **Networking**: TP-Link WiFi 6, Cisco Managed Switch, D-Link\n\nVisit our **E-Commerce Store** for full catalog with specs and prices. You can add items to your cart directly!",
  },
  {
    keywords: [
      "service",
      "repair",
      "fix",
      "cctv",
      "wifi",
      "network setup",
      "virus",
      "install",
      "recover",
      "data",
      "web",
      "website",
      "cyber",
    ],
    response:
      "\uD83D\uDD27 **IT Services at NextGen IT Hub**\n\nWe provide professional IT services:\n\n\u2022 Computer & Laptop Repair\n\u2022 Networking Setup (LAN/WAN/WiFi)\n\u2022 Software Installation & OS Setup\n\u2022 Data Recovery from damaged storage\n\u2022 CCTV & Security Camera Installation\n\u2022 Web Design & Development\n\u2022 Cybersecurity & Antivirus Protection\n\u2022 IT Consulting for businesses\n\nContact us at our shop or call for home/office visits!",
  },
  {
    keywords: [
      "contact",
      "phone",
      "address",
      "location",
      "where",
      "visit",
      "call",
      "email",
      "hours",
    ],
    response:
      "\uD83D\uDCCD **NextGen IT Hub \u2014 Contact Information**\n\n\uD83C\uDFEA **Shop Address**: Main Market, Itanagar, Arunachal Pradesh\n\n\uD83D\uDCDE **Phone**: +91 98640-XXXXX\n\uD83D\uDCE7 **Email**: info@nextgenithuib.in\n\u23F0 **Hours**: Mon-Sat: 9:00 AM \u2013 7:00 PM\n\nFormerly known as **Manash PC World** \u2013 serving the region since 2010. We also provide online support for all services!",
  },
];

const GREETING =
  "Hi! I\u2019m **NextGen AI Assistant**. How can I help you today? Ask me about jobs, documents, products, or IT services!";

function getAIResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();

  for (const { keywords, response } of SMART_RESPONSES) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return response;
    }
  }

  if (
    lower.includes("hello") ||
    lower.includes("hi") ||
    lower.includes("hey") ||
    lower.includes("namaste")
  ) {
    return "Hello! Welcome to **NextGen IT Hub**. I can help with job searches, document guidance, product info, and IT services. What do you need?";
  }

  if (
    lower.includes("thank") ||
    lower.includes("thanks") ||
    lower.includes("dhanyawad")
  ) {
    return "You\u2019re welcome! \uD83D\uDE0A Is there anything else I can help you with? Feel free to ask about jobs, documents, our store, or IT services!";
  }

  return `\uD83E\uDD14 That's an interesting question! Here's what I can help you with:\n\n\u2022 \uD83D\uDCBC **Job Updates** \u2013 Government & private sector jobs\n\u2022 \uD83D\uDCCB **Document Guidance** \u2013 Aadhaar, PAN, Passport & more\n\u2022 \uD83D\uDCBB **Products & Prices** \u2013 Our electronics store\n\u2022 \uD83D\uDD27 **IT Services** \u2013 Repairs, networking, CCTV\n\u2022 \uD83D\uDCCD **Contact Info** \u2013 Visit or call us`;
}

function MessageBubble({
  content,
}: { content: string; role: "user" | "assistant" }) {
  const parts = content.split(/(\*\*.*?\*\*)/g);
  return (
    <span>
      {parts.map((part, idx) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          // biome-ignore lint/suspicious/noArrayIndexKey: static render
          return <strong key={idx}>{part.slice(2, -2)}</strong>;
        }
        // biome-ignore lint/suspicious/noArrayIndexKey: static render
        return <span key={idx}>{part}</span>;
      })}
    </span>
  );
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: "init", role: "assistant", content: GREETING },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: scrolling on messages/typing is intentional
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 100);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;

    const userMessage: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(
      () => {
        const response = getAIResponse(text);
        const aiMessage: Message = {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: response,
        };
        setMessages((prev) => [...prev, aiMessage]);
        setIsTyping(false);
      },
      800 + Math.random() * 400,
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const sendPrompt = (prompt: string) => {
    const text = prompt.trim();
    if (!text) return;
    const userMessage: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);
    setTimeout(
      () => {
        const response = getAIResponse(text);
        const aiMessage: Message = {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: response,
        };
        setMessages((prev) => [...prev, aiMessage]);
        setIsTyping(false);
      },
      800 + Math.random() * 400,
    );
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            data-ocid="chatbot.open_modal_button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-full font-semibold text-sm shadow-lg hover:scale-105 transition-transform"
            style={{
              background: "linear-gradient(135deg, #1FB6B2, #0D9488)",
              color: "#fff",
            }}
          >
            <Zap size={16} />
            NextGen AI Assistant
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            data-ocid="chatbot.dialog"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[350px] sm:w-[400px] rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            style={{
              background: "#fff",
              border: "1px solid #E6ECF2",
              maxHeight: "80vh",
              height: "580px",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-4 py-3 flex-shrink-0"
              style={{
                background: "linear-gradient(135deg, #0B1F2E, #0E3A5A)",
              }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(31,182,178,0.2)" }}
                >
                  <Bot size={16} style={{ color: "#1FB6B2" }} />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">
                    NextGen AI Assistant
                  </div>
                  <div
                    className="flex items-center gap-1 text-[10px]"
                    style={{ color: "#8BA5BB" }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    Online
                  </div>
                </div>
              </div>
              <button
                type="button"
                data-ocid="chatbot.close.button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg transition-colors hover:bg-white/10"
                style={{ color: "#8BA5BB" }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 flex flex-col gap-3"
              style={{ background: "#F7F9FC" }}
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${
                    msg.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      background:
                        msg.role === "assistant"
                          ? "rgba(31,182,178,0.15)"
                          : "#0B1F2E",
                    }}
                  >
                    {msg.role === "assistant" ? (
                      <Bot size={13} style={{ color: "#1FB6B2" }} />
                    ) : (
                      <User size={13} style={{ color: "#fff" }} />
                    )}
                  </div>
                  <div
                    className={`max-w-[78%] px-3 py-2.5 rounded-2xl text-xs leading-relaxed ${
                      msg.role === "user" ? "rounded-tr-sm" : "rounded-tl-sm"
                    }`}
                    style={{
                      background: msg.role === "user" ? "#0B1F2E" : "#fff",
                      color: msg.role === "user" ? "#fff" : "#0B1F2E",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    <MessageBubble content={msg.content} role={msg.role} />
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex items-start gap-2.5">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(31,182,178,0.15)" }}
                  >
                    <Bot size={13} style={{ color: "#1FB6B2" }} />
                  </div>
                  <div
                    className="px-3 py-2.5 rounded-2xl rounded-tl-sm"
                    style={{
                      background: "#fff",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                    }}
                  >
                    <div className="flex gap-1 items-center h-4">
                      {[0, 1, 2].map((idx) => (
                        <span
                          key={idx}
                          className="w-1.5 h-1.5 rounded-full animate-bounce"
                          style={{
                            background: "#1FB6B2",
                            animationDelay: `${idx * 0.15}s`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick prompts */}
            <div
              className="px-3 py-2 flex gap-1.5 overflow-x-auto flex-shrink-0"
              style={{
                background: "#fff",
                borderTop: "1px solid #E6ECF2",
              }}
            >
              {["Jobs", "Documents", "Products", "Services", "Contact"].map(
                (prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    data-ocid="chatbot.quick_prompt.button"
                    onClick={() => sendPrompt(prompt)}
                    className="flex-shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-colors"
                    style={{
                      background: "rgba(31,182,178,0.1)",
                      color: "#0D9488",
                      border: "1px solid rgba(31,182,178,0.25)",
                    }}
                  >
                    {prompt}
                  </button>
                ),
              )}
            </div>

            {/* Input */}
            <div
              className="px-3 py-3 flex items-center gap-2 flex-shrink-0"
              style={{ background: "#fff", borderTop: "1px solid #E6ECF2" }}
            >
              <Input
                ref={inputRef}
                data-ocid="chatbot.input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything..."
                className="flex-1 text-sm rounded-full border-border"
              />
              <Button
                data-ocid="chatbot.send.button"
                size="icon"
                disabled={!input.trim() || isTyping}
                onClick={handleSend}
                className="rounded-full w-9 h-9 flex-shrink-0"
                style={{ background: "#1FB6B2", color: "#fff" }}
              >
                <Send size={14} />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
