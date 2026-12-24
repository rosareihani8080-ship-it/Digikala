import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  Check,
  Copy,
  Terminal,
  User,
  Mic,
} from 'lucide-react';
import { ChatMessage } from '../types/dashboard';
import {
  ChatHistorySidebar,
  useChatHistory,
  nowTime,
  CHAT_API_URL,
  getOrAskEmail,
} from './ChatbotHistory';

// Browser speech recognition (works in Chrome / Edge, not in Firefox)
const SpeechRecognitionAPI: any =
  typeof window !== 'undefined'
    ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    : undefined;

interface ChatbotViewProps {
  onUpdateSubLocation: (sub: string) => void;
}

export const ChatbotView: React.FC<ChatbotViewProps> = ({ onUpdateSubLocation }) => {
  // ایمیل کاربر: هر ایمیل یک کاربر جدا در دیتابیس است
  const [email] = useState(getOrAskEmail);

  // تاریخچه‌ی گفتگوها (کد آن در ChatbotHistory.tsx است و از بک‌اند می‌خواند)
  const {
    sortedConversations,
    activeId,
    setActiveId,
    messages,
    addMessage,
    registerConversation,
    touchConversation,
    handleNewChat,
    handleDelete,
    renameConversation,
  } = useChatHistory(email);

  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // voice state
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    'پرفروش‌ترین برندها کدومان؟',
    'محصولات با بالاترین امتیاز رو معرفی کن',
    'چند محصول در دیتابیس هست؟',
    'بیشترین نظرات منفی مربوط به کدوم محصولاتن؟',
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, activeId]);

  // Stop the microphone when leaving the page
  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const toggleListening = () => {
    if (!SpeechRecognitionAPI) {
      setVoiceError('این مرورگر از ورودی صوتی پشتیبانی نمی‌کند. از Chrome یا Edge استفاده کن.');
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      return;
    }

    const recognition = new SpeechRecognitionAPI();
    recognition.lang = 'fa-IR';
    recognition.interimResults = true;
    recognition.continuous = false;

    const baseText = inputValue;

    recognition.onstart = () => {
      setIsListening(true);
      setVoiceError(null);
    };

    recognition.onresult = (event: any) => {
      let transcript = '';
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setInputValue((baseText ? baseText + ' ' : '') + transcript);
    };

    recognition.onerror = (event: any) => {
      setIsListening(false);
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setVoiceError(
          'دسترسی به میکروفون داده نشد. صفحه را با آدرس localhost باز کن و اجازه‌ی میکروفون را بزن.'
        );
      } else if (event.error === 'network') {
        setVoiceError('اتصال به سرویس تشخیص صدا برقرار نشد. اینترنت یا فیلترینگ را چک کن.');
      } else if (event.error === 'no-speech') {
        setVoiceError('صدایی شنیده نشد. دوباره امتحان کن.');
      } else {
        setVoiceError('خطا در ورودی صوتی.');
      }
    };

    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    if (isListening) recognitionRef.current?.stop();

    // 'new' یعنی گفتگوی جدیدی که هنوز در دیتابیس ساخته نشده
    const isNew = activeId === 'new';

    const bot = (t: string): ChatMessage => ({
      id: `bot-${Date.now()}`,
      sender: 'assistant',
      text: t,
      timestamp: nowTime(),
    });

    addMessage({
      id: `user-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: nowTime(),
    });
    setInputValue('');
    setIsTyping(true);
    onUpdateSubLocation('پاسخ مشاور هوشمند');

    try {
      const res = await fetch(CHAT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          chatInput: text.trim(),
          conversationId: isNew ? undefined : Number(activeId),
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        const errors: Record<number, string> = {
          400: 'ایمیل یا متن سوال معتبر نیست.',
          403: 'حافظه گفتگوهای تو پر شده است. چند گفتگوی قدیمی را از لیست حذف کن و دوباره تلاش کن.',
          429: 'تعداد درخواست‌ها زیاد است. کمی صبر کن.',
          502: 'سرویس چت در دسترس نیست. دوباره تلاش کن.',
        };
        addMessage(bot(errors[res.status] ?? 'خطا در پردازش درخواست.'));
        return;
      }

            addMessage(bot(data.output ?? 'جوابی دریافت نشد.'));

      if (data.limit && data.used / data.limit >= 0.9) {
        addMessage(
          bot(
            ` ${Math.round((data.used / data.limit) * 100)}٪ از حافظه گفتگوهایت پر شده است. گفتگوهای قدیمی را حذف کن.`
          )
        );
      }

      if (isNew && data.conversationId) {
        registerConversation(String(data.conversationId), text.trim());
      } else {
        touchConversation(activeId);
      }
    } catch (err) {
      addMessage(bot('خطا در اتصال به سرور. دوباره تلاش کن.'));
    } finally {
      setIsTyping(false);
    }
  };
  const copySql = (sql: string, id: string) => {
    navigator.clipboard.writeText(sql);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] rounded-2xl bg-[#12131e] border border-[#232136] overflow-hidden shadow-2xl">
      {/* ستون تاریخچه */}
      <ChatHistorySidebar
        conversations={sortedConversations}
        activeId={activeId}
        onSelect={setActiveId}
        onNew={handleNewChat}
        onDelete={handleDelete}
        onRename={renameConversation}
      />

      {/* Main chat column */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Chat header */}
        <div className="p-4 border-b border-[#232136] bg-[#141525] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-purple-900/50 text-purple-300 border border-purple-500/30">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                <span>مشاور هوشمند با هوش مصنوعی</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                  متصل به SQL
                </span>
              </h3>
              <p className="text-xs text-neutral-400">
                پاسخ به سوالات آماری و تصمیم‌گیری بر مبنای داده‌های زنده فروشگاه
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-neutral-400">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>هسته AI: GapGPT</span>
          </div>
        </div>

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';

            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${isUser ? 'mr-auto flex-row-reverse' : 'ml-auto'}`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center text-xs font-bold ${
                    isUser
                      ? 'bg-purple-600 text-white'
                      : 'bg-[#1b1d2e] border border-purple-500/30 text-purple-300'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div
                  className={`flex-1 rounded-2xl p-4 text-xs md:text-sm space-y-2.5 ${
                    isUser
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'bg-[#171828] border border-[#26283d] text-neutral-200'
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                  {/* Suggested SQL block */}
                  {msg.suggestedSql && (
                    <div className="rounded-xl bg-[#0e0f19] border border-[#2b2d44] p-3 overflow-hidden text-right font-mono text-xs">
                      <div className="flex items-center justify-between pb-2 border-b border-[#1f2135] text-[11px] text-neutral-400">
                        <span className="flex items-center gap-1.5 font-sans">
                          <Terminal className="w-3.5 h-3.5 text-purple-400" />
                          <span>کوئری استخراج مستقیم از دیتابیس:</span>
                        </span>
                        <button
                          onClick={() => copySql(msg.suggestedSql!, msg.id)}
                          className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#1e2034] hover:bg-purple-900/40 text-purple-300 transition-colors"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span>کپی شد</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>کپی SQL</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="text-purple-300 pt-2 overflow-x-auto text-left ltr dir-ltr whitespace-pre font-mono">
                        {msg.suggestedSql}
                      </pre>
                    </div>
                  )}

                  {/* Data Summary metrics */}
                  {msg.dataSummary && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1 font-sans">
                      {msg.dataSummary.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-2 rounded-lg bg-[#141525] border border-[#23253b] text-center"
                        >
                          <span className="text-[10px] text-neutral-400 block">{item.label}</span>
                          <span className="font-bold text-xs text-purple-300 font-mono">
                            {item.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div
                    className={`text-[10px] text-left pt-1 ${
                      isUser ? 'text-purple-200' : 'text-neutral-500'
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center gap-3 text-xs text-neutral-400 p-2">
              <div className="w-8 h-8 rounded-xl bg-[#1b1d2e] border border-purple-500/30 text-purple-300 flex items-center justify-center">
                <Bot className="w-4 h-4 animate-spin" />
              </div>
              <span className="animate-pulse">
                مشاور در حال استعلام از دیتابیس و پردازش پاسخ است...
              </span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts Bar */}
        <div className="px-4 py-2 border-t border-[#232136] bg-[#10111d] overflow-x-auto flex items-center gap-2 scrollbar-none">
          <span className="text-xs text-neutral-400 shrink-0 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>پیشنهادها:</span>
          </span>
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="text-xs px-2.5 py-1 rounded-lg bg-[#171928] hover:bg-purple-950/60 text-neutral-300 hover:text-purple-200 border border-[#26283e] hover:border-purple-500/40 whitespace-nowrap transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Voice error message */}
        {voiceError && (
          <div className="px-4 py-2 text-xs text-amber-300 bg-amber-950/40 border-t border-amber-500/20">
            {voiceError}
          </div>
        )}

        {/* Input bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 border-t border-[#232136] bg-[#141525] flex items-center gap-2"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={
              isListening
                ? 'در حال گوش دادن... صحبت کن'
                : 'هر سوالی درباره کالاها، نظرات، فروشندگان یا کوئری‌های SQL دارید بپرسید...'
            }
            className="flex-1 px-4 py-2.5 rounded-xl bg-[#1a1c2c] border border-[#2c2f45] focus:border-purple-500 text-white placeholder-neutral-500 text-xs md:text-sm focus:outline-none transition-colors"
          />
          <button
            type="button"
            onClick={toggleListening}
            title={isListening ? 'توقف ضبط' : 'ورودی صوتی'}
            className={`p-2.5 rounded-xl border text-white shrink-0 transition-colors ${
              isListening
                ? 'bg-red-600 border-red-400 animate-pulse'
                : 'bg-[#1a1c2c] border-[#2c2f45] hover:border-purple-500 text-purple-300'
            }`}
          >
            <Mic className="w-4 h-4" />
          </button>
          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-2 transition-colors shrink-0"
          >
            <span>ارسال</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
