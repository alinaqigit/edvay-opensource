import React from 'react';
import { LLMChatClient } from '@/components/pages/ClientViews';

export const metadata = {
  title: 'Edvay Chat - Personalized Learning AI',
  description: 'Ask questions, explore topics, generate quizzes, and learn visually with your custom AI tutor.',
};

export default function ChatPage() {
  return <LLMChatClient />;
}
