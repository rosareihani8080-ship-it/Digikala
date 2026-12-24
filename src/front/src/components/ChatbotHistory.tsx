import React, { useState, useEffect, useRef } from 'react';
import { Plus, MessageSquare, Trash2, Pencil } from 'lucide-react';
import { ChatMessage } from '../types/dashboard';

// ---------------------------------------------------------------
// ثابت‌ها و نوع داده‌ها
// ---------------------------------------------------------------
// آدرس چت (بک‌اند). تاریخچه حالا در دیتابیس chathistory ذخیره می‌شود
export const CHAT_API_URL = 'http://127.0.0.1:8000/api/chat/';

const EMAIL_KEY = 'chatEmail'; // فقط ایمیل در مرورگر می‌ماند، نه تاریخچه
const NEW_ID = 'new'; // یعنی گفتگوی جدیدی که هنوز در دیتابیس ساخته نشده
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface Conversation {
  id: string; // همان id گفتگو در دیتابیس (به صورت رشته)
  title: string;
  updatedAt: number;
}

// ---------------------------------------------------------------
// توابع کمکی
// ---------------------------------------------------------------
export const newId = () => `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export const nowTime = () =>
  new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });

const toTime = (iso: string) =>
  new Date(iso).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });

const makeWelcome = (): ChatMessage => ({
  id: `welcome-${newId()}`,
  sender: 'assistant',
  text: 'سلام! من مشاور هوشمند دیجی‌کالا هستم. درباره‌ی محصولات، برندها و نظرات کاربران بپرس.',
  timestamp: nowTime(),
});

// ایمیل کاربر: از مرورگر می‌خواند، اگر نبود یک بار می‌پرسد (تا ۳ بار)
export const getOrAskEmail = (): string => {
  const saved = localStorage.getItem(EMAIL_KEY);
  if (saved && EMAIL_RE.test(saved)) return saved;

  for (let i = 0; i < 3; i++) {
    const typed = (window.prompt('ایمیل خود را وارد کنید:') ?? '').trim().toLowerCase();
    if (EMAIL_RE.test(typed)) {
      localStorage.setItem(EMAIL_KEY, typed);
      return typed;
    }
  }
  return '';
};

// ---------------------------------------------------------------
// هوک: مدیریت تاریخچه‌ی گفتگوها (خواندن و حذف از بک‌اند)
// ---------------------------------------------------------------
export function useChatHistory(email: string) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string>(NEW_ID);
  const [messages, setMessages] = useState<ChatMessage[]>([makeWelcome()]);

  // وقتی گفتگوی جدید بعد از اولین جواب ساخته می‌شود، نباید پیام‌ها دوباره از سرور لود شوند
  const skipNextLoad = useRef(false);

  const q = `email=${encodeURIComponent(email)}`;

  // ۱) لیست گفتگوهای این کاربر را از بک‌اند بگیر
  useEffect(() => {
    if (!email) return;
    fetch(`${CHAT_API_URL}conversations/?${q}`)
      .then((r) => r.json())
      .then((data) =>
        setConversations(
          (data.results ?? []).map((c: any) => ({
            id: String(c.id),
            title: c.title,
            updatedAt: Date.parse(c.updated_at),
          }))
        )
      )
      .catch(() => {});
  }, [email]);

  // ۲) هر وقت گفتگوی فعال عوض شد، پیام‌هایش را از بک‌اند بگیر
  useEffect(() => {
    if (skipNextLoad.current) {
      skipNextLoad.current = false;
      return;
    }
    if (activeId === NEW_ID) {
      setMessages([makeWelcome()]);
      return;
    }
    fetch(`${CHAT_API_URL}conversations/${activeId}/?${q}`)
      .then((r) => r.json())
      .then((data) =>
        setMessages(
          (data.results ?? []).map((m: any, i: number) => ({
            id: `m-${activeId}-${i}`,
            sender: m.role === 'user' ? 'user' : 'assistant',
            text: m.content,
            timestamp: toTime(m.created_at),
          }))
        )
      )
      .catch(() => {});
  }, [activeId, email]);

  const sortedConversations = [...conversations].sort((a, b) => b.updatedAt - a.updatedAt);

  // اضافه کردن پیام به صفحه (ذخیره در دیتابیس را خود بک‌اند انجام می‌دهد)
  const addMessage = (msg: ChatMessage) => setMessages((prev) => [...prev, msg]);

  // بعد از اولین جواب یک گفتگوی جدید: آن را در لیست بگذار و فعالش کن
  const registerConversation = (id: string, firstQuestion: string) => {
    skipNextLoad.current = true;
    setConversations((prev) => [
      { id, title: firstQuestion.slice(0, 50), updatedAt: Date.now() },
      ...prev,
    ]);
    setActiveId(id);
  };

  // گفتگوی فعلی را بالای لیست بیاور
  const touchConversation = (id: string) =>
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, updatedAt: Date.now() } : c)));

  const handleNewChat = () => {
    if (activeId === NEW_ID && messages.length <= 1) return;
    setActiveId(NEW_ID);
    setMessages([makeWelcome()]);
  };

  const handleDelete = async (id: string) => {
    const backup = conversations; // برای برگرداندن لیست اگر سرور خطا داد

    // اول فوراً از صفحه حذفش کن (کاربر منتظر سرور نمی‌ماند)
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (id === activeId) {
      setActiveId(NEW_ID);
      setMessages([makeWelcome()]);
    }

    // بعد از دیتابیس پاک کن؛ اگر نشد، لیست را برگردان
    try {
      const res = await fetch(`${CHAT_API_URL}conversations/${id}/?${q}`, { method: 'DELETE' });
      if (!res.ok) setConversations(backup);
    } catch {
      setConversations(backup);
    }
  };

    // تغییر نام: اول داخل صفحه عوض می‌شود، بعد در دیتابیس ذخیره می‌شود
  const renameConversation = async (id: string, title: string) => {
    const clean = title.trim().slice(0, 60);
    if (!clean) return;

    const backup = conversations;
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, title: clean } : c)));

    try {
      const res = await fetch(`${CHAT_API_URL}conversations/${id}/?${q}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: clean }),
      });
      if (!res.ok) setConversations(backup);
    } catch {
      setConversations(backup);
    }
  };

  return {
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
  };
}

// ---------------------------------------------------------------
// کامپوننت: ستون کناری تاریخچه
// ---------------------------------------------------------------
interface ChatHistorySidebarProps {
  conversations: Conversation[];
  activeId: string;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
  onRename: (id: string, title: string) => void;
}

export const ChatHistorySidebar: React.FC<ChatHistorySidebarProps> = ({
  conversations,
  activeId,
  onSelect,
  onNew,
  onDelete,
  onRename,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');

  const startRename = (conv: Conversation) => {
    setEditingId(conv.id);
    setEditingTitle(conv.title);
  };

  const saveRename = () => {
    if (editingId) onRename(editingId, editingTitle);
    setEditingId(null);
  };

  return (
    <aside className="hidden md:flex w-60 shrink-0 flex-col border-l border-[#232136] bg-[#10111d]">
      <div className="p-3 border-b border-[#232136]">
        <button
          onClick={onNew}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>گفتگوی جدید</span>
        </button>
      </div>

      <div className="px-3 pt-3 pb-1 text-[11px] text-neutral-500">تاریخچه گفتگوها</div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {conversations.map((conv) => {
          const isActive = conv.id === activeId;
          const isEditing = conv.id === editingId;

          return (
            <div
              key={conv.id}
              onClick={() => !isEditing && onSelect(conv.id)}
              className={`group flex items-center gap-2 px-2.5 py-2 rounded-lg cursor-pointer text-xs transition-colors ${
                isActive
                  ? 'bg-purple-900/40 text-purple-200 border border-purple-500/30'
                  : 'text-neutral-300 hover:bg-[#171928] border border-transparent'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 shrink-0 text-purple-400" />

              {isEditing ? (
                <input
                  autoFocus
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  onBlur={saveRename}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') saveRename();
                    if (e.key === 'Escape') setEditingId(null);
                  }}
                  maxLength={60}
                  className="flex-1 min-w-0 px-1.5 py-0.5 rounded bg-[#1a1c2c] border border-purple-500/50 text-white text-xs focus:outline-none"
                />
              ) : (
                <>
                  <span className="flex-1 truncate">{conv.title}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      startRename(conv);
                    }}
                    title="تغییر نام"
                    className="opacity-0 group-hover:opacity-100 text-neutral-500 hover:text-purple-300 transition-opacity"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(conv.id);
                    }}
                    title="حذف گفتگو"
                    className="opacity-0 group-hover:opacity-100 text-neutral-500 hover:text-red-400 transition-opacity"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};
