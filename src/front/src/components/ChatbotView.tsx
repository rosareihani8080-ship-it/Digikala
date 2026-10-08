import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Code2, 
  Database, 
  Check, 
  Copy, 
  Terminal,
  User
} from 'lucide-react';
import { ChatMessage } from '../types/dashboard';
import { INITIAL_CHAT_MESSAGES } from '../data/mockData';

interface ChatbotViewProps {
  onUpdateSubLocation: (sub: string) => void;
}

export const ChatbotView: React.FC<ChatbotViewProps> = ({ onUpdateSubLocation }) => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    'وضعیت ۲۳,۲۸۶ کالای ناموفق را تحلیل کن',
    'کدام فروشندگان بالاترین بازدهی را دارند؟',
    'کوئری SQL استخراج نظرات منفی ۵ ماه اخیر',
    'پیش‌بینی حراج جمعه سیاه برای دسته‌های دیجیتال',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);
    onUpdateSubLocation('پاسخ مشاور هوشمند');

    // Simulate smart backend SQL analytics response
    setTimeout(() => {
      let botResponse: ChatMessage;

      if (text.includes('ناموفق')) {
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'assistant',
          text: 'بر اساس تحلیل داده‌های دیتابیس کالاها و نظرات، از بین ۲۳,۲۸۶ کالای ناموفق، ۶۱٪ مربوط به لوازم جانبی ارزان‌قیمت بدون نام و نشان با نرخ مرجوعی بالای ۷.۴٪ است. پیشنهاد می‌شود ۵۰۰ فروشنده متخلف اخطار دریافت کنند.',
          timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
          suggestedSql: `SELECT p.product_id, p.title, COUNT(r.id) AS negative_count, AVG(r.rating) AS avg_rating\nFROM catalog_items p\nJOIN product_reviews r ON p.id = r.product_id\nWHERE p.status = 'unsuccessful' AND r.rating <= 2\nGROUP BY p.product_id, p.title\nORDER BY negative_count DESC\nLIMIT 20;`,
          dataSummary: [
            { label: 'نرخ مرجوعی میانگین', value: '۷.۴٪' },
            { label: 'سهم کالاهای غیراصل', value: '۶۱٪' },
            { label: 'کاهش درآمد ناشی از مرجوعی', value: '۱۸.۴ میلیارد تومان' },
          ],
        };
      } else if (text.includes('کوئری') || text.includes('SQL')) {
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'assistant',
          text: 'کوئری بهینه‌سازی‌شده برای دیتابیس PostgreSQL دیجی‌کالا جهت تفکیک نظرات منفی به همراه دلایل نارضایتی:',
          timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
          suggestedSql: `SELECT \n  r.review_id,\n  r.product_code,\n  r.created_at,\n  r.comment_body,\n  r.complaint_tag\nFROM product_reviews r\nWHERE r.stars <= 2 \n  AND r.created_at >= NOW() - INTERVAL '5 months'\nORDER BY r.created_at DESC;`,
          dataSummary: [
            { label: 'تعداد رکوردهای بازگشتی', value: '۵۰۴,۸۸۳ رکورد' },
            { label: 'شاخص ایندکس', value: 'idx_reviews_date_stars' },
          ],
        };
      } else {
        botResponse = {
          id: `bot-${Date.now()}`,
          sender: 'assistant',
          text: `پرسش شما بررسی شد. در حال حاضر ۲۵,۸۱۶ فروشنده موفق (۸۸.۳٪) با میانگین رضایت ۹۱٪ و پایبندی به ارسال ۹۶.۵٪ در پورتال فعال هستند. شاخص کل نظرات روی ۶,۱۵۵,۷۶۴ دیدگاه تثبیت شده و روند رشد فصلی رو به افزایش است.`,
          timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
          suggestedSql: `SELECT \n  COUNT(*) AS total_verified_sellers,\n  AVG(fulfillment_rate) AS avg_fulfillment\nFROM sellers \nWHERE status = 'ACTIVE' AND rating >= 4.0;`,
          dataSummary: [
            { label: 'فروشندگان تاییدشده', value: '۲۵,۸۱۶' },
            { label: 'میانگین رضایت مشتری', value: '۹۱٪' },
          ],
        };
      }

      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 900);
  };

  const copySql = (sql: string, id: string) => {
    navigator.clipboard.writeText(sql);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] rounded-2xl bg-[#12131e] border border-[#232136] overflow-hidden shadow-2xl">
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
          <span>هسته AI: Gemini 3.5</span>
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
            <span className="animate-pulse">مشاور در حال استعلام از دیتابیس و پردازش پاسخ است...</span>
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
          placeholder="هر سوالی درباره کالاها، نظرات، فروشندگان یا کوئری‌های SQL دارید بپرسید..."
          className="flex-1 px-4 py-2.5 rounded-xl bg-[#1a1c2c] border border-[#2c2f45] focus:border-purple-500 text-white placeholder-neutral-500 text-xs md:text-sm focus:outline-none transition-colors"
        />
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
  );
};
