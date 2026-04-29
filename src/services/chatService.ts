import { apiGetRequest, apiRequest } from './api';
import { Conversation } from '../types';

/**
 * Fetches the list of dynamic users/conversations from the server.
 */
export async function getUsers(token: string): Promise<Conversation[]> {
  return apiGetRequest<Conversation[]>(`/users?token=${encodeURIComponent(token)}`);
}

/**
 * Sends a message to a specific receiver.
 */
export async function sendMessageApi(token: string, receiverId: number, message: string) {
  return apiRequest(`/send-message?token=${encodeURIComponent(token)}`, {
    receiver_id: receiverId,
    message,
  });
}

/**
 * Fetches messages for a specific user conversation.
 */
export async function getMessagesApi(token: string, userId: number): Promise<any> {
  return apiGetRequest(`/messages/${userId}?token=${encodeURIComponent(token)}`);
}
/**
 * Fetches the list of all users from the server.
 */
export async function getAllUsers(token: string): Promise<Conversation[]> {
  return apiGetRequest<Conversation[]>(`/users/all?token=${encodeURIComponent(token)}`);
}
/**
 * Deletes a chat conversation with a specific user.
 */
export async function deleteChatApi(token: string, userId: number) {
  return apiRequest(`/chat/delete?token=${encodeURIComponent(token)}`, {
    user_id: userId,
  });
}

/**
 * Marks messages from a specific sender as read.
 */
export async function markReadApi(token: string, senderId: number) {
  return apiRequest(`/chat/mark-read?token=${encodeURIComponent(token)}`, {
    sender_id: senderId,
  });
}
