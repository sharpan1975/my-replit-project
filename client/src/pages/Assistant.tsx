import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, Bot, User, Sparkles } from "lucide-react";
import { useState, useRef, useEffect } from "react";

type Message = {
  id: number;
  role: 'user' | 'assistant';
  text: string;
};

const INITIAL_MESSAGES: Message[] = [
  { id: 1, role: 'assistant', text: "Hello! I'm your Export Assistant. I have analyzed the latest market trends. How can I help you increase your profits today?" },
];

export default function Assistant() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newUserMsg: Message = { id: Date.now(), role: 'user', text: inputValue };
    setMessages(prev => [...prev, newUserMsg]);
    setInputValue("");
    setIsTyping(true);

    // Mock AI Response
    setTimeout(() => {
      const responseText = getMockResponse(inputValue);
      const newAiMsg: Message = { id: Date.now() + 1, role: 'assistant', text: responseText };
      setMessages(prev => [...prev, newAiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const getMockResponse = (input: string): string => {
    const lower = input.toLowerCase();
    if (lower.includes("onion")) return "Based on my data, Red Onion prices in Dubai are rising. The current selling price is ₹45/kg, which gives you a margin of roughly 40%. It's a good time to export.";
    if (lower.includes("profit") || lower.includes("margin")) return "Your average profit margin this month is 22%. To increase this, I recommend shifting focus to 'Spices' which are currently showing a 45% margin in UAE markets.";
    if (lower.includes("export")) return "For June, I recommend exporting: 1. Red Onion (High Demand), 2. Alphonso Mango (Seasonal Peak), 3. Cardamom (Stable Price).";
    return "I can help you with price analysis, profit forecasting, and export recommendations. Try asking 'Is onion profitable?' or 'What should I export?'";
  };

  return (
    <Layout>
       <div className="h-[calc(100vh-8rem)] flex flex-col max-w-4xl mx-auto">
          <Card className="flex-1 flex flex-col shadow-lg border-primary/10 overflow-hidden">
            <CardHeader className="bg-primary/5 border-b border-primary/10 py-4">
               <div className="flex items-center gap-3">
                 <div className="bg-primary/20 p-2 rounded-full">
                    <Bot className="h-6 w-6 text-primary" />
                 </div>
                 <div>
                   <CardTitle className="text-lg">Export Advisor AI</CardTitle>
                   <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Online • Local Model
                   </p>
                 </div>
               </div>
            </CardHeader>
            
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/5" ref={scrollRef as any}>
               {messages.map((msg) => (
                 <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {msg.role === 'assistant' && (
                       <Avatar className="h-8 w-8 mt-1 border border-primary/20 bg-primary/5">
                          <AvatarFallback className="text-primary"><Bot className="h-4 w-4" /></AvatarFallback>
                       </Avatar>
                    )}
                    
                    <div className={`
                       max-w-[80%] rounded-2xl px-4 py-3 text-sm shadow-sm
                       ${msg.role === 'user' 
                         ? 'bg-primary text-primary-foreground rounded-tr-sm' 
                         : 'bg-card border border-border rounded-tl-sm'
                       }
                    `}>
                       {msg.text}
                    </div>

                    {msg.role === 'user' && (
                       <Avatar className="h-8 w-8 mt-1 bg-sidebar text-sidebar-foreground">
                          <AvatarFallback><User className="h-4 w-4" /></AvatarFallback>
                       </Avatar>
                    )}
                 </div>
               ))}
               {isTyping && (
                  <div className="flex gap-3 justify-start">
                     <Avatar className="h-8 w-8 mt-1 border border-primary/20 bg-primary/5">
                        <AvatarFallback className="text-primary"><Bot className="h-4 w-4" /></AvatarFallback>
                     </Avatar>
                     <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex items-center gap-1">
                        <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce"></span>
                        <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce delay-75"></span>
                        <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce delay-150"></span>
                     </div>
                  </div>
               )}
            </CardContent>

            <CardFooter className="p-4 bg-card border-t border-border">
               <div className="flex gap-2 w-full">
                  <Input 
                    placeholder="Ask about prices, margins, or products..." 
                    className="flex-1 shadow-inner bg-muted/20 focus-visible:ring-primary/20"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  />
                  <Button onClick={handleSend} className="shadow-md shadow-primary/20">
                     <Send className="h-4 w-4" />
                  </Button>
               </div>
            </CardFooter>
          </Card>
          
          <div className="flex justify-center gap-2 mt-4 overflow-x-auto pb-2">
             {["Is onion profitable now?", "What should I export?", "Show top buyers"].map((suggestion, i) => (
                <Button 
                   key={i} 
                   variant="outline" 
                   size="sm" 
                   className="text-xs rounded-full border-primary/20 hover:bg-primary/5 text-muted-foreground hover:text-primary whitespace-nowrap"
                   onClick={() => {
                      setInputValue(suggestion);
                      // Optional: auto-send
                   }}
                >
                   <Sparkles className="h-3 w-3 mr-1" /> {suggestion}
                </Button>
             ))}
          </div>
       </div>
    </Layout>
  );
}