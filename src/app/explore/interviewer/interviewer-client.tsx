'use client';
import { useState } from 'react';
import { Bot, User, Loader2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

type Message = {
  role: 'user' | 'ai';
  content: string;
};

const initialMessages: Message[] = [
    {
        role: 'ai',
        content: "Welcome to the AI Interviewer! What topic would you like to be interviewed on today? (e.g., 'React Hooks', 'Python Data Structures', 'Product Management')"
    }
];


export function InterviewerClient() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTopicSet, setIsTopicSet] = useState(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response since flow is not available
    setTimeout(() => {
        let aiResponse: Message;
        if (!isTopicSet) {
            aiResponse = {
                role: 'ai',
                content: `Great! I will now start asking you questions about **${input}**. \n\nLet's begin. \n\n*AI interview logic is not implemented yet, but this is where your first question would appear.*`
            };
            setIsTopicSet(true);
        } else {
            aiResponse = {
                role: 'ai',
                content: "*AI feedback and follow-up question logic is not implemented yet. This is where I would give you feedback and ask the next question.*"
            };
        }
        setMessages((prev) => [...prev, aiResponse]);
        setIsLoading(false);
    }, 1500);

  };

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 lg:py-16">
      <PageHeader
        title="AI Interviewer"
        description="Hone your interview skills. The AI will ask you questions and provide feedback."
      />
      <Card className="w-full max-w-3xl mx-auto">
        <CardContent className="p-0">
          <div className="flex flex-col h-[60vh]">
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-6">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={cn(
                      'flex items-start gap-4',
                      message.role === 'user' ? 'justify-end' : ''
                    )}
                  >
                    {message.role === 'ai' && (
                      <Avatar>
                        <AvatarFallback>
                          <Bot />
                        </AvatarFallback>
                      </Avatar>
                    )}
                    <div
                      className={cn(
                        'rounded-lg p-3 max-w-lg',
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      )}
                    >
                      <p className="text-sm whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: message.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                    </div>
                    {message.role === 'user' && (
                      <Avatar>
                        <AvatarFallback>
                          <User />
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarFallback>
                        <Bot />
                      </AvatarFallback>
                    </Avatar>
                    <div className="rounded-lg p-3 bg-muted">
                      <Loader2 className="h-5 w-5 animate-spin" />
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
            <div className="p-4 border-t">
              <form
                onSubmit={handleSendMessage}
                className="flex items-center gap-2"
              >
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={!isTopicSet ? "Enter interview topic..." : "Type your answer..."}
                  disabled={isLoading}
                  autoFocus
                />
                <Button type="submit" disabled={isLoading || !input.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
