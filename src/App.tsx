import { useState } from 'react';
import { WebchatProvider } from '@botpress/webchat';
import { AnimatePresence, motion } from 'motion/react';
import { BottomNavigation } from './components/BottomNavigation';
import { ChatInterface } from './components/ChatInterface';
import { ExploreScreen } from './components/ExploreScreen';
import { HomeScreen } from './components/HomeScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { Sidebar } from './components/Sidebar';
import {
  BOTPRESS_BASE_URL,
  BOTPRESS_BOT_ID,
  BOTPRESS_CLIENT_ID,
  isBotpressConfigured,
  isBotpressVibeConfigured,
  useBotpressChatbot,
  useChatbot,
} from './hooks/useChatbot';
import type { NavTab, StudentProfile } from './types/chatbot';

const DEFAULT_PROFILE: StudentProfile = {
  campus: 'Digos Main Campus',
  program: 'BSIT',
  yearLevel: '2nd Year',
  membershipStatus: 'Regular Member',
};

function AppContent({
  studentProfile,
  onUpdateProfile,
  chatbot,
  botpressReady,
  vibeConfig,
}: {
  studentProfile: StudentProfile;
  onUpdateProfile: (profile: StudentProfile) => void;
  chatbot: ReturnType<typeof useChatbot>;
  botpressReady: boolean;
  vibeConfig?: { botId: string; baseUrl: string };
}) {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);
  const [chats, setChats] = useState([{ id: '1', title: 'Chat 1' }]);
  const [activeChatId, setActiveChatId] = useState('1');

  const {
    messages,
    isLoading,
    sendMessage,
    retryLastFailed,
    clearConversation,
    startEmptyConversation,
  } = chatbot;

  const handleQuickAction = (question: string) => {
    setActiveTab('chat');
    if (vibeConfig) {
      setPendingPrompt(question);
    } else {
      void sendMessage(question);
    }
  };

  const handleStartConversation = () => {
    setActiveTab('chat');
  };

  const handleNewChat = () => {
    setActiveTab('chat');
    setPendingPrompt(null);
    if (vibeConfig) {
      const nextIndex = chats.length + 1;
      const newChat = { id: String(Date.now()), title: `Chat ${nextIndex}` };
      setChats((prev) => [newChat, ...prev]);
      setActiveChatId(newChat.id);
    } else {
      void clearConversation();
    }
  };

  const handleSelectChat = (chatId: string) => {
    setPendingPrompt(null);
    setActiveChatId(chatId);
    setActiveTab('chat');
  };

  return (
    <div className="min-h-screen bg-[#F4F8FF] text-[#17243A] flex">
      {/* Desktop Left Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onNewChat={handleNewChat}
        messageCount={messages.length}
        chats={vibeConfig ? chats : undefined}
        activeChatId={activeChatId}
        onSelectChat={handleSelectChat}
      />

      {/* Main Content Stage */}
      <main className="flex-1 min-w-0">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              <HomeScreen
                studentProfile={studentProfile}
                onStartConversation={handleStartConversation}
                onQuickAction={handleQuickAction}
                onNavigate={setActiveTab}
              />
            </motion.div>
          )}

          {activeTab === 'chat' && (
            <motion.div
              key="chat"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
            >
              <ChatInterface
                messages={messages}
                isLoading={isLoading}
                onSendMessage={(text) =>
                  vibeConfig ? setPendingPrompt(text) : void sendMessage(text)
                }
                onClearChat={() => void startEmptyConversation()}
                onRetry={() => void retryLastFailed()}
                isBotpressConfigured={botpressReady}
                vibeConfig={vibeConfig}
                vibeStorageKey={`vdk-edge-chat-${activeChatId}`}
                pendingPrompt={pendingPrompt}
                onPendingPromptConsumed={() => setPendingPrompt(null)}
              />
            </motion.div>
          )}

          {activeTab === 'explore' && (
            <motion.div
              key="explore"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              <ExploreScreen onAskQuestion={handleQuickAction} />
            </motion.div>
          )}

          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProfileScreen
                profile={studentProfile}
                onUpdateProfile={onUpdateProfile}
                onStartChat={handleStartConversation}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNavigation activeTab={activeTab} onSelectTab={setActiveTab} />
    </div>
  );
}

function BotpressApp({
  studentProfile,
  onUpdateProfile,
}: {
  studentProfile: StudentProfile;
  onUpdateProfile: (profile: StudentProfile) => void;
}) {
  const chatbot = useBotpressChatbot(studentProfile);
  return (
    <AppContent
      studentProfile={studentProfile}
      onUpdateProfile={onUpdateProfile}
      chatbot={chatbot}
      botpressReady
    />
  );
}

function PreviewApp({
  studentProfile,
  onUpdateProfile,
  vibeConfig,
}: {
  studentProfile: StudentProfile;
  onUpdateProfile: (profile: StudentProfile) => void;
  vibeConfig?: { botId: string; baseUrl: string };
}) {
  const chatbot = useChatbot(studentProfile);
  return (
    <AppContent
      studentProfile={studentProfile}
      onUpdateProfile={onUpdateProfile}
      chatbot={chatbot}
      botpressReady={Boolean(vibeConfig)}
      vibeConfig={vibeConfig}
    />
  );
}

export default function App() {
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(DEFAULT_PROFILE);

  if (isBotpressVibeConfigured) {
    return (
      <PreviewApp
        studentProfile={studentProfile}
        onUpdateProfile={setStudentProfile}
        vibeConfig={{
          botId: BOTPRESS_BOT_ID,
          baseUrl: BOTPRESS_BASE_URL,
        }}
      />
    );
  }

  if (isBotpressConfigured) {
    return (
      <WebchatProvider clientId={BOTPRESS_CLIENT_ID}>
        <BotpressApp
          studentProfile={studentProfile}
          onUpdateProfile={setStudentProfile}
        />
      </WebchatProvider>
    );
  }

  return (
    <PreviewApp
      studentProfile={studentProfile}
      onUpdateProfile={setStudentProfile}
    />
  );
}
