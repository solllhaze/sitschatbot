import React from 'react';
import {
  Compass,
  Home,
  MessageCircle,
  Plus,
  User,
} from 'lucide-react';
import type { NavTab } from '../types/chatbot';
import { AssistantAvatar } from './AssistantAvatar';

export interface SidebarChatSession {
  id: string;
  title: string;
}

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onNewChat: () => void;
  messageCount: number;
  chats?: SidebarChatSession[];
  activeChatId?: string;
  onSelectChat?: (chatId: string) => void;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'chat', label: 'Chat', icon: MessageCircle },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'profile', label: 'Profile', icon: User },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  onNewChat,
  messageCount,
  chats,
  activeChatId,
  onSelectChat,
}) => {
  return (
    <aside
      aria-label="Primary Sidebar Navigation"
      className="hidden lg:flex flex-col w-64 shrink-0 bg-white border-r border-[#E6EFFC] h-screen sticky top-0 select-none"
    >
      {/* Brand Lockup */}
      <div className="px-5 pt-6 pb-5">
        <button
          type="button"
          onClick={() => onSelectTab('profile')}
          className="w-full text-left rounded-2xl bg-[#F4F8FF] hover:bg-[#EAF3FF] p-3 flex items-center gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8]"
        >
          <AssistantAvatar size="sm" mood="happy" className="shrink-0" />
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-[#17243A] leading-tight truncate">
              Solair
            </p>
            <p className="text-[11px] text-[#5E6E85] leading-snug mt-0.5 truncate">
              BSIT · DIT · ACT Buddy
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={onNewChat}
          className="mt-4 w-full min-h-[44px] px-4 py-2.5 rounded-2xl bg-[#17243A] hover:bg-[#1749B5] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_6px_16px_rgba(23,36,58,0.14)] transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8] focus-visible:ring-offset-2 whitespace-nowrap"
        >
          <Plus className="w-4 h-4 shrink-0" />
          <span>New Chat</span>
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-2xl flex items-center justify-between text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8] ${
                isActive
                  ? 'bg-[#EAF3FF] text-[#1749B5] font-semibold'
                  : 'text-[#5E6E85] hover:bg-[#F4F8FF] hover:text-[#17243A]'
              }`}
            >
              <span className="flex items-center gap-3 whitespace-nowrap">
                <Icon
                  className={`w-5 h-5 shrink-0 ${
                    isActive ? 'text-[#3478E8]' : 'text-[#8290A5]'
                  }`}
                  strokeWidth={isActive ? 2.25 : 1.9}
                />
                <span>{item.label}</span>
              </span>
              {item.id === 'chat' && messageCount > 1 && (
                <span className="text-xs tabular-nums text-[#3478E8] font-semibold">
                  {messageCount}
                </span>
              )}
            </button>
          );
        })}

        {chats && chats.length > 0 && onSelectChat && (
          <div className="pt-4 mt-3 border-t border-[#EEF4FF]">
            <p className="px-3.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8290A5]">
              Conversations
            </p>
            <div className="space-y-1">
              {chats.map((chat) => {
                const isSelected = activeTab === 'chat' && chat.id === activeChatId;
                return (
                  <button
                    key={chat.id}
                    type="button"
                    onClick={() => onSelectChat(chat.id)}
                    className={`w-full min-h-[38px] px-3.5 py-2 rounded-xl flex items-center gap-2.5 text-xs font-medium transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3478E8] ${
                      isSelected
                        ? 'bg-[#F4F8FF] text-[#1749B5] font-semibold'
                        : 'text-[#5E6E85] hover:bg-[#F4F8FF]/70 hover:text-[#17243A]'
                    }`}
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0 opacity-75" />
                    <span className="truncate">{chat.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </aside>
  );
};
