import { useEffect, useRef, useState } from 'react';
import { Bot, RotateCcw, Send, User } from 'lucide-react';
import { getOfflineJsrAnswer } from '../data/offlineGuide';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isOffline?: boolean;
}

interface HinglishAssistantProps {
  externalPrompt: { id: number; text: string } | null;
  focusTrigger: number;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Namaste dost! Main hoon **JSR Dost**, Buddeshar Majhi ka Apna Jamshedpur AI guide.\n\nMujhse kuch bhi pucho — RVSCET canteen ke samosa-chai, Jubilee Park Gate No. 2 morning jog, Sakchi Gol Chakkar ki ₹10 kadak chai, Dimna Lake Sunset Point, ya Bistupur Food Street ke momos & litti chokha. Batao aaj kya explore karna hai?',
};

const STARTER_CHIPS = [
  'RVSCET canteen aur Sakchi ₹10 chai ke baare mein batao!',
  'Bistupur Food Street pe momo aur litti chokha kahan best hai?',
  'Jubilee Park Gate No. 2 aur Dimna Lake sunset plan batao',
];

function renderFormattedText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, lineIdx) => {
    const trimmed = line.trim();
    const isBullet = trimmed.startsWith('- ') || trimmed.startsWith('* ');
    const cleanLine = isBullet ? trimmed.slice(2) : line;

    const parts = cleanLine.split(/(\*\*[^*]+\*\*)/g);
    const renderedParts = parts.map((part, partIdx) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={partIdx} className="font-semibold text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={partIdx}>{part}</span>;
    });

    if (!trimmed) {
      return <div key={lineIdx} className="h-2" />;
    }

    if (isBullet) {
      return (
        <div key={lineIdx} className="flex items-start gap-2 pl-1 leading-relaxed">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" aria-hidden="true" />
          <span>{renderedParts}</span>
        </div>
      );
    }

    return (
      <p key={lineIdx} className="leading-relaxed">
        {renderedParts}
      </p>
    );
  });
}

export default function HinglishAssistant({
  externalPrompt,
  focusTrigger,
}: HinglishAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastHandledPromptId = useRef<number | null>(null);

  const scrollToBottom = () => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isStreaming]);

  useEffect(() => {
    if (focusTrigger > 0) {
      inputRef.current?.focus();
    }
  }, [focusTrigger]);

  const applyOfflineAnswer = (assistantMsgId: string, queryText: string) => {
    const offlineReply = getOfflineJsrAnswer(queryText);
    setMessages((prev) =>
      prev.map((m) =>
        m.id === assistantMsgId
          ? { ...m, content: offlineReply, isOffline: true }
          : m
      )
    );
  };

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isStreaming) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
    };
    const assistantMsgId = `assistant-${Date.now()}`;
    const placeholderAssistant: ChatMessage = {
      id: assistantMsgId,
      role: 'assistant',
      content: '',
    };

    const nextHistory = [...messages, userMsg];
    setMessages([...nextHistory, placeholderAssistant]);
    setInput('');
    setIsStreaming(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory
            .filter((m) => m.id !== 'welcome')
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!response.ok || !response.body) {
        applyOfflineAnswer(assistantMsgId, text);
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';
      let usedOfflineMode = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const eventChunk of events) {
          const line = eventChunk.trim();
          if (!line.startsWith('data:')) continue;
          const jsonStr = line.slice(5).trim();
          if (!jsonStr) continue;

          const parsed = JSON.parse(jsonStr) as {
            text?: string;
            done?: boolean;
            offline?: boolean;
            error?: string;
          };

          if (parsed.offline) {
            usedOfflineMode = true;
          }

          if (parsed.text) {
            accumulated += parsed.text;
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantMsgId
                  ? { ...m, content: accumulated, isOffline: usedOfflineMode }
                  : m
              )
            );
          }

          if (parsed.error && !accumulated.trim()) {
            applyOfflineAnswer(assistantMsgId, text);
            return;
          }
        }
      }

      if (!accumulated.trim()) {
        applyOfflineAnswer(assistantMsgId, text);
      }
    } catch {
      applyOfflineAnswer(assistantMsgId, text);
    } finally {
      setIsStreaming(false);
    }
  };

  useEffect(() => {
    if (externalPrompt && externalPrompt.id !== lastHandledPromptId.current) {
      lastHandledPromptId.current = externalPrompt.id;
      void sendMessage(externalPrompt.text);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalPrompt]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    if (isStreaming) return;
    setMessages([INITIAL_MESSAGE]);
  };

  return (
    <section
      id="assistant"
      aria-labelledby="assistant-heading"
      className="scroll-mt-20 border-t border-sky-400/15 bg-[#060E1E]"
    >
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
              By Buddeshar Majhi · Hinglish Assistant
            </p>
            <h2
              id="assistant-heading"
              className="font-display mt-1 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Chat with JSR Dost
            </h2>
          </div>
          <p className="text-sm text-slate-300">
            Friendly local answers in Hinglish — routes, food, colleges, and Buddeshar&apos;s picks.
          </p>
        </div>

        {/* Chat Container */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-sky-400/20 bg-[#0B172E] shadow-2xl shadow-black/45">
          {/* Chat Header */}
          <div className="flex items-center justify-between border-b border-sky-400/15 bg-[#10203F] px-4 py-3.5 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/25 to-sky-500/25 border border-sky-400/20">
                <Bot className="h-5 w-5 text-orange-400" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-white sm:text-base">
                  JSR Dost
                </p>
                <p className="text-xs text-slate-300">
                  By Buddeshar Majhi · Apna Jamshedpur Guide
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              disabled={isStreaming}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-sky-400/20 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-sky-500/10 hover:text-white disabled:opacity-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>New Chat</span>
            </button>
          </div>

          {/* Messages Viewport */}
          <div
            ref={scrollContainerRef}
            className="h-[380px] sm:h-[420px] space-y-4 overflow-y-auto px-4 py-5 sm:px-6"
          >
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    isUser ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {!isUser && (
                    <div
                      aria-hidden="true"
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-500/20 text-orange-400"
                    >
                      <Bot className="h-4 w-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm sm:max-w-[78%] sm:text-[15px] ${
                      isUser
                        ? 'bg-sky-500/25 border border-sky-400/35 text-white'
                        : 'bg-[#112242] border border-sky-400/15 text-slate-100'
                    }`}
                  >
                    {msg.content ? (
                      <div>
                        <div className="space-y-1.5">
                          {renderFormattedText(msg.content)}
                        </div>
                        {msg.isOffline && (
                          <p className="mt-2.5 border-t border-sky-400/15 pt-2 text-[11px] font-medium text-orange-300/90">
                            Offline Mode - Buddeshar&apos;s own answers
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-xs text-slate-300 py-1">
                        <span className="inline-block h-2 w-2 rounded-full bg-orange-400 animate-bounce" />
                        <span>JSR Dost type kar raha hai...</span>
                      </div>
                    )}
                  </div>

                  {isUser && (
                    <div
                      aria-hidden="true"
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/25 text-sky-300"
                    >
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Starter Prompt Chips */}
          {messages.length <= 1 && (
            <div className="flex flex-wrap gap-2 border-t border-sky-400/10 bg-[#09152B] px-4 py-3 sm:px-6">
              {STARTER_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  disabled={isStreaming}
                  onClick={() => void sendMessage(chip)}
                  className="min-h-[38px] rounded-lg border border-sky-400/20 bg-[#112242] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-orange-400/60 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                >
                  {chip}
                </button>
              ))}
            </div>
          )}

          {/* Chat Input Form */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-sky-400/15 bg-[#0F1E3B] p-3 sm:px-6 sm:py-4"
          >
            <label htmlFor="jsr-chat-input" className="sr-only">
              Type your question in Hinglish or English
            </label>
            <input
              ref={inputRef}
              id="jsr-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isStreaming}
              placeholder="Hinglish ya English mein kuch bhi pucho..."
              className="min-h-[46px] flex-1 rounded-xl border border-sky-400/20 bg-[#071124] px-4 text-sm text-white placeholder:text-slate-400 focus:border-orange-400 focus:outline-none disabled:opacity-60 sm:text-base"
            />
            <button
              type="submit"
              disabled={isStreaming || !input.trim()}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-45 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 sm:px-5"
            >
              <span>Send</span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
