import {useEffect, useRef, useState, type FormEvent} from 'react';
import {Bot, Loader2, MessageSquareText, RotateCcw, Send, X} from 'lucide-react';
import {type RoutePath} from '../data/content';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

interface NoventixChatbotProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

const STARTER_PROMPTS = [
  'Which QR plan fits a 15-table Jaipur cafe?',
  'How does your Google review flow stay compliant?',
  'What is included in your marketing retainers?',
];

const INITIAL_GREETING: ChatMessage = {
  role: 'model',
  text: 'Hi! I am the Noventix assistant. Ask me about our Jaipur-built QR menu plans, 30-day restaurant pilot, or digital marketing services.',
};

export default function NoventixChatbot({currentPath, onNavigate}: NoventixChatbotProps) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'standard' | 'fast'>('standard');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, sending]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || sending) return;

    setErrorMsg('');
    const nextHistory: ChatMessage[] = [...messages, {role: 'user', text: trimmed}];
    setMessages(nextHistory);
    setInput('');
    setSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          messages: nextHistory.filter((_, idx) => idx > 0), // Exclude static UI greeting from Gemini history
          mode,
          currentPage: currentPath,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        reply?: string;
        error?: string;
      };
      if (!response.ok || !data.ok || !data.reply) {
        setErrorMsg(data.error || 'Could not reach the assistant right now.');
      } else {
        setMessages((prev) => [...prev, {role: 'model', text: data.reply!}]);
      }
    } catch {
      setErrorMsg('Connection issue while reaching the assistant. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setMessages([INITIAL_GREETING]);
    setErrorMsg('');
    setInput('');
  };

  return (
    <>
      {open && (
        <section
          aria-label="Noventix AI Growth Assistant"
          className="nvx-pop-in fixed bottom-18 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[390px] bg-white border border-slate-200 rounded-2xl shadow-xl flex flex-col overflow-hidden max-h-[min(540px,calc(100vh-6rem))]"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Bot className="w-4 h-4 text-blue-300 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-display text-sm font-bold truncate">Noventix Assistant</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <div className="flex items-center bg-slate-800 rounded-md p-0.5 text-[11px] font-medium">
                <button
                  type="button"
                  onClick={() => setMode('standard')}
                  className={`px-2 py-0.5 rounded transition-colors cursor-pointer whitespace-nowrap ${
                    mode === 'standard' ? 'bg-blue-700 text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Balanced
                </button>
                <button
                  type="button"
                  onClick={() => setMode('fast')}
                  className={`px-2 py-0.5 rounded transition-colors cursor-pointer whitespace-nowrap ${
                    mode === 'fast' ? 'bg-blue-700 text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Fast
                </button>
              </div>

              <button
                type="button"
                aria-label="Reset conversation"
                onClick={handleReset}
                className="p-1.5 text-slate-300 hover:text-white rounded-md hover:bg-slate-800 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Close assistant"
                onClick={() => setOpen(false)}
                className="p-1.5 text-slate-300 hover:text-white rounded-md hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Thread */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {messages.map((msg, index) => (
              <div
                key={`${msg.role}-${index}`}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-blue-700 text-white'
                      : 'bg-white border border-slate-200 text-slate-800'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {sending && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-500">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-700" aria-hidden="true" />
                  <span>Thinking...</span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 space-y-1.5"
              >
                <p>{errorMsg}</p>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onNavigate('/contact');
                  }}
                  className="font-semibold text-red-900 underline cursor-pointer"
                >
                  Open contact form instead
                </button>
              </div>
            )}

            {messages.length === 1 && !sending && (
              <div className="pt-1 space-y-1.5">
                <p className="text-xs font-medium text-slate-500">Quick questions:</p>
                <div className="flex flex-col gap-1.5">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="text-left text-xs font-medium text-blue-700 bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 rounded-lg px-3 py-2 transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
            <input
              type="text"
              aria-label="Ask Noventix a question"
              placeholder="Ask about plans, demo, or marketing..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:bg-white"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              aria-label="Send message"
              className="nvx-cta-btn inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 text-white shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close assistant — Noventix AI' : 'Ask AI — open Noventix Assistant'}
        className="nvx-cta-btn inline-flex items-center gap-2 h-11 px-4 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900 whitespace-nowrap cursor-pointer"
      >
        {open ? (
          <>
            <X className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Close</span>
          </>
        ) : (
          <>
            <MessageSquareText className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Ask AI</span>
          </>
        )}
      </button>
    </>
  );
}
