import { useAppStore } from '../stores/useAppStore';
import { Conversation } from '../types';

export const conversationService = {
  async getConversations(): Promise<Conversation[]> {
    return useAppStore.getState().conversations;
  },

  async getConversationById(id: string): Promise<Conversation | undefined> {
    return useAppStore.getState().conversations.find((c) => c.id === id);
  },

  async getConversationByLeadId(leadId: string): Promise<Conversation | undefined> {
    return useAppStore.getState().conversations.find((c) => c.leadId === leadId);
  },

  async sendMessage(conversationId: string, text: string, sender: 'human' | 'prospect' = 'human'): Promise<void> {
    useAppStore.getState().sendMessage(conversationId, text, sender);
  },

  async takeOverConversation(conversationId: string): Promise<void> {
    useAppStore.getState().takeOverConversation(conversationId);
  },

  async toggleAI(conversationId: string, active: boolean): Promise<void> {
    useAppStore.getState().toggleAIForConversation(conversationId, active);
  },
};
