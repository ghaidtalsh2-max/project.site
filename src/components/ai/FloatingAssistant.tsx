'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useI18n } from '@/context/I18nContext';
import { useJourney } from '@/context/JourneyContext';
import { X, Send, Loader2, Sparkles, MessageSquare } from 'lucide-react';

export function FloatingAssistant() {
  const { t, isRTL } = useI18n();
  const { mode, intent, chatMessages, isSendingChat, chatError, sendChatMessage, activeTab } = useJourney();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Only show after arrival
  if (mode !== 'arrived') return null;

  // Auto-scroll
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, open]);

  const handleSend = async () => {
    if (!input.trim() || isSendingChat) return;
    const text = input.trim();
    setInput('');
    await sendChatMessage(text);
  };

  const destination = intent?.destination?.city || intent?.destination?.country || intent?.destination?.name || '';

  const starters = [
    t.chat.starter1,
    t.chat.starter2,
    t.chat.starter3,
  ];

  return (
    <>
      {/* Floating Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className={`
            fixed z-50 bottom-6 shadow-glow-lg
            flex items-center gap-2.5 px-4 py-3 rounded-2xl
            text-white text-sm font-bold
            transition-all duration-300 hover:scale-105 active:scale-95
            ${isRTL ? 'left-6' : 'right-6'}
          `}
          style={{
            background: 'linear-gradient(135deg, #E65F91 0%, #8067C7 100%)',
            boxShadow: '0 8px 24px -4px rgba(230,95,145,0.5)',
          }}
          aria-label={t.chat.openBtn}
          id="floating-ai-btn"
        >
          <Sparkles className="w-4 h-4" />
          <span className="hidden sm:inline">{t.chat.openBtn}</span>
          {chatMessages.length > 1 && (
            <span className="absolute -top-2 -end-2 w-5 h-5 rounded-full bg-white text-cosmic-rose text-[10px] font-black flex items-center justify-center">
              {chatMessages.length - 1}
            </span>
          )}
        </button>
      )}

      {/* Drawer Panel */}
      {open && (
        <>
          {/* Overlay (mobile) */}
          <div
            className="fixed inset-0 z-50 bg-cosmic-navy/50 backdrop-blur-sm sm:hidden"
            onClick={() => setOpen(false)}
            aria-hidden
          />

          <div
            className={`
              fixed z-50 bottom-0 sm:bottom-6
              ${isRTL ? 'left-0 sm:left-6' : 'right-0 sm:right-6'}
              w-full sm:w-[380px]
              flex flex-col
              bg-moon-white dark:bg-[#0D1628]
              sm:rounded-2xl rounded-t-2xl
              border border-cosmic-navy/10 dark:border-white/10
              shadow-cosmic-dark
              overflow-hidden
              animate-slideInRight
            `}
            style={{ maxHeight: 'min(600px, 85svh)' }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-4 py-3.5 border-b border-cosmic-navy/8 dark:border-white/8 flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, rgba(230,95,145,0.08) 0%, rgba(128,103,199,0.08) 100%)',
              }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #E65F91, #8067C7)' }}
                >
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-cosmic-navy dark:text-white leading-none">
                    {t.chat.title}
                  </p>
                  {destination && (
                    <p className="text-[11px] text-cosmic-navy/45 dark:text-white/35 mt-0.5">
                      {destination}
                    </p>
                  )}
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-cosmic-navy/50 dark:text-white/40 hover:bg-cosmic-navy/5 dark:hover:bg-white/5 transition-colors"
                id="floating-ai-close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 min-h-0">
              {chatMessages.length === 0 ? (
                <div className="text-center py-6">
                  <MessageSquare className="w-8 h-8 text-cosmic-navy/20 dark:text-white/15 mx-auto mb-3" />
                  <p className="text-sm text-cosmic-navy/45 dark:text-white/35">
                    {t.chat.subtitle}
                  </p>
                  {/* Starters */}
                  <div className="mt-4 space-y-2">
                    {starters.map((s, i) => (
                      <button
                        key={i}
                        onClick={() => { setInput(s); }}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-cosmic-navy/10 dark:border-white/10 bg-cosmic-navy/3 dark:bg-white/3 text-cosmic-navy/60 dark:text-white/50 hover:border-cosmic-rose/30 hover:bg-cosmic-rose/5 hover:text-cosmic-rose transition-all text-start"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? (isRTL ? 'justify-start' : 'justify-end') : (isRTL ? 'justify-end' : 'justify-start')}`}
                  >
                    <div
                      className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'text-white rounded-br-sm'
                          : 'bg-cosmic-navy/5 dark:bg-white/8 text-cosmic-navy dark:text-white rounded-bl-sm'
                      }`}
                      style={msg.role === 'user' ? {
                        background: 'linear-gradient(135deg, #E65F91, #8067C7)',
                        borderRadius: isRTL ? '1rem 1rem 1rem 0.25rem' : '1rem 1rem 0.25rem 1rem',
                      } : {}}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))
              )}

              {isSendingChat && (
                <div className={`flex ${isRTL ? 'justify-end' : 'justify-start'}`}>
                  <div className="px-3.5 py-2.5 rounded-2xl bg-cosmic-navy/5 dark:bg-white/8 flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-cosmic-rose" />
                    <span className="text-xs text-cosmic-navy/50 dark:text-white/40">{t.chat.thinking}</span>
                  </div>
                </div>
              )}

              {chatError && (
                <p className="text-xs text-red-500 dark:text-red-400 text-center">{chatError}</p>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="flex-shrink-0 border-t border-cosmic-navy/8 dark:border-white/8 p-3">
              <div className="flex items-end gap-2 bg-cosmic-navy/5 dark:bg-white/5 rounded-xl border border-cosmic-navy/8 dark:border-white/8 px-3 py-2">
                <textarea
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t.chat.inputPlaceholder}
                  disabled={isSendingChat}
                  className="flex-1 bg-transparent text-sm text-cosmic-navy dark:text-white placeholder-cosmic-navy/35 dark:placeholder-white/30 resize-none focus:outline-none min-h-[20px] max-h-[80px]"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  id="floating-ai-input"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isSendingChat}
                  className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
                  style={{ background: 'linear-gradient(135deg, #E65F91, #8067C7)' }}
                  id="floating-ai-send"
                >
                  {isSendingChat
                    ? <Loader2 className="w-4 h-4 animate-spin" />
                    : <Send className="w-3.5 h-3.5" />
                  }
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
