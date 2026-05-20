import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MOCK_CHAT_HISTORY, MOCK_CHAT_MESSAGES, MOCK_AI_RESPONSES } from "@/data/mockData";
import { MessageSquare, Send, Bot, User, Plus, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ChatPage() {
  const [messages, setMessages] = useState(MOCK_CHAT_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const newMsg = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim()
    };

    setMessages(prev => [...prev, newMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const randomResponse = MOCK_AI_RESPONSES[Math.floor(Math.random() * MOCK_AI_RESPONSES.length)];
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: randomResponse
      }]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] md:h-screen bg-background overflow-hidden">

      {/* Sidebar - Desktop Only */}
      <div className="hidden lg:flex flex-col w-72 border-l border-border bg-card">
        <div className="p-4 border-b border-border">
          <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2" data-testid="button-new-chat">
            <Plus className="w-4 h-4" /> محادثة جديدة
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-2 pt-2">الأخيرة</div>
          {MOCK_CHAT_HISTORY.map((chat) => (
            <button key={chat.id} className="w-full text-right p-3 rounded-lg hover:bg-accent transition-colors flex flex-col gap-1 text-sm group">
              <span className="font-medium text-foreground group-hover:text-primary transition-colors">{chat.title}</span>
              <span className="text-xs text-muted-foreground">{chat.date}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-background relative max-w-4xl mx-auto w-full">

        {/* Header */}
        <header className="h-16 flex items-center justify-center border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-2 text-primary font-semibold">
            <Bot className="w-5 h-5" /> مدرب IronMind
          </div>
        </header>

        {/* Message List */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'mr-auto flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center ${
                  msg.role === 'user' ? 'bg-secondary text-secondary-foreground' : 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                }`}>
                  {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                </div>

                <div className={`p-4 rounded-2xl text-sm md:text-base leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-secondary text-secondary-foreground rounded-tl-sm'
                    : 'bg-card border border-border rounded-tr-sm shadow-sm'
                }`}>
                  {msg.content}
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex gap-4 max-w-[85%]"
              >
                <div className="w-8 h-8 shrink-0 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/20">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="p-4 rounded-2xl bg-card border border-border rounded-tr-sm flex items-center gap-2 h-14">
                  <div className="flex gap-1">
                    <motion.div className="w-2 h-2 rounded-full bg-primary" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                    <motion.div className="w-2 h-2 rounded-full bg-primary" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                    <motion.div className="w-2 h-2 rounded-full bg-primary" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-background">
          <div className="relative max-w-3xl mx-auto flex items-end gap-2 bg-card border border-border rounded-xl p-2 focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/50 transition-all shadow-sm">
            <Button
              size="icon"
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              data-testid="button-send-message"
              className={`h-10 w-10 shrink-0 rounded-lg transition-all ${input.trim() ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20' : 'bg-secondary text-muted-foreground'}`}
            >
              <Send className="w-4 h-4" />
            </Button>
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="اسأل مدربك أي شيء..."
              className="min-h-[44px] max-h-32 bg-transparent border-none focus-visible:ring-0 resize-none py-3 text-base shadow-none text-right"
              rows={1}
              data-testid="input-chat-message"
            />
          </div>
          <div className="text-center mt-2 flex items-center justify-center gap-1 text-[10px] md:text-xs text-muted-foreground">
            <Info className="w-3 h-3" /> IronMind AI قد يخطئ. تحقق من النصائح التدريبية الحرجة.
          </div>
        </div>
      </div>
    </div>
  );
}
