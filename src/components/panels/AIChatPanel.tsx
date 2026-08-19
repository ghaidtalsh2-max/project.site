'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useJourney } from '@/context/JourneyContext';
import { useI18n } from '@/context/I18nContext';
import { Card, Badge, Button } from '@/components/ui';
import {
  Compass,
  Send,
  Sparkles,
  Bot,
  User,
  HelpCircle,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';

export function AIChatPanel() {
  const {
    chatMessages,
    isSendingChat,
    chatError,
    sendChatMessage,
    intent,
  } = useJourney();
  const { t, isRTL } = useI18n();
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const starters = [
    t.chat.starter1,
    t.chat.starter2,
    t.chat.starter3,
    t.chat.starter4,
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, isSendingChat]);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim() || isSendingChat) return;
    const msg = inputMessage;
    setInputMessage('');
    sendChatMessage(msg);
  };

  const handleSelectStarter = (starter: string) => {
    sendChatMessage(starter);
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <Badge variant="pink">{t.chat.badge}</Badge>
          <span className="text-xs text-gray-500 font-medium">
            {intent?.destination?.name}
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-wasl-navy-900 dark:text-white">
          {t.chat.title}
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          {t.chat.subtitle}
        </p>
      </div>

      {/* Main Chat Box Card */}
      <Card className="flex flex-col h-[600px] border-gray-200/80 dark:border-white/10 overflow-hidden shadow-card">
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {chatMessages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6">
              <div className="w-12 h-12 rounded-2xl bg-wasl-pink-50 dark:bg-wasl-pink-950/40 text-wasl-pink-500 flex items-center justify-center mb-3">
                <Compass className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base text-wasl-navy-900 dark:text-white mb-1">
                {isRTL ? 'اسأل مساعد «وَصْل» عن أي تفصيل' : 'Ask WASL Anything'}
              </h4>
              <p className="text-xs text-gray-500 max-w-sm">
                {isRTL
                  ? 'يمكنك الاستفسار عن الإتيكيت، السكن، الإجراءات الحكومية، أو الأمان في وجهتك.'
                  : 'Get instant cultural guidance, logistics orientation, or daily lifestyle tips.'}
              </p>
            </div>
          ) : (
            chatMessages.map((msg) => {
              const isAssistant = msg.role === 'assistant';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    isAssistant ? 'justify-start' : 'justify-end'
                  }`}
                >
                  {isAssistant && (
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-wasl-pink-500 to-purple-600 flex items-center justify-center text-white flex-shrink-0 shadow-sm mt-0.5">
                      <Compass className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                      isAssistant
                        ? 'bg-gray-100 dark:bg-wasl-navy-800 text-wasl-navy-950 dark:text-gray-100 border border-gray-200/50 dark:border-white/5'
                        : 'bg-wasl-pink-500 text-white shadow-sm'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{msg.content}</div>
                  </div>

                  {!isAssistant && (
                    <div className="w-8 h-8 rounded-xl bg-wasl-navy-800 dark:bg-wasl-navy-700 flex items-center justify-center text-white flex-shrink-0 shadow-sm mt-0.5">
                      <User className="w-4 h-4 text-gray-300" />
                    </div>
                  )}
                </div>
              );
            })
          )}

          {/* Thinking Indicator */}
          {isSendingChat && (
            <div className="flex items-start gap-3 justify-start animate-fadeIn">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-wasl-pink-500 to-purple-600 flex items-center justify-center text-white flex-shrink-0 shadow-sm">
                <Compass className="w-4 h-4 animate-spin" />
              </div>
              <div className="rounded-2xl px-4 py-3 bg-gray-100 dark:bg-wasl-navy-800 text-xs text-gray-500 flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-wasl-pink-500 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-wasl-pink-500 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-wasl-pink-500 animate-bounce [animation-delay:0.4s]" />
                </div>
                <span>{t.chat.thinking}</span>
              </div>
            </div>
          )}

          {chatError && (
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{chatError}</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Starter Chips */}
        <div className="p-3 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-wasl-navy-950/40">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {starters.map((starter, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectStarter(starter)}
                disabled={isSendingChat}
                className="whitespace-nowrap text-[11px] px-3 py-1 rounded-full border border-gray-200 dark:border-white/10 bg-white dark:bg-wasl-navy-800 text-gray-600 dark:text-gray-300 hover:border-wasl-pink-400 hover:text-wasl-pink-600 transition-all flex-shrink-0"
              >
                💡 {starter}
              </button>
            ))}
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSend} className="p-3 bg-white dark:bg-wasl-navy-900 border-t border-gray-100 dark:border-white/5 flex items-center gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder={t.chat.inputPlaceholder}
            disabled={isSendingChat}
            className="flex-1 px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-gray-100 dark:bg-wasl-navy-800 border-0 text-wasl-navy-950 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-wasl-pink-400"
          />

          <Button
            type="submit"
            size="md"
            disabled={!inputMessage.trim() || isSendingChat}
            className="px-4"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </Card>
    </div>
  );
}
