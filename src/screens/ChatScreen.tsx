import React, { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { chatStyles, chatDynamic } from '../styles/ChatScreen.styles';
import { Conversation, Message } from '../types';
import { sendMessageApi, getMessagesApi, markReadApi } from '../services/chatService';
import Colors from '../constants/colors';

interface Props {
  conversation: Conversation;
  onBack: () => void;
}

export default function ChatScreen({ conversation, onBack }: Props) {
  const insets = useSafeAreaInsets();
  const listRef = useRef<FlatList>(null);

  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');

  // ─────────────────────────────
  // 1. LOAD OLD MESSAGES (API)
  // ─────────────────────────────
  useEffect(() => {
    const loadMessages = async () => {
      try {
        const token = await AsyncStorage.getItem('authToken');
        if (!token) return;

        const res = await getMessagesApi(token, Number(conversation.id));
        const data = Array.isArray(res) ? res : (res as any)?.data || [];

        const formatted: Message[] = data.map((msg: any) => ({
          id: String(msg.id),
          text: msg.message || '',
          senderId: String(msg.sender_id) === String(conversation.id) ? 'other' : 'me',
          timestamp: msg.created_at
            ? new Date(msg.created_at).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })
            : '',
          status: 'read',
        }));

        setMessages(formatted);

        setTimeout(() => {
          listRef.current?.scrollToEnd({ animated: true });
        }, 300);

      } catch (err) {
        console.log('Load messages error:', err);
      }
    };

    loadMessages();
  }, [conversation.id]);

  useEffect(() => {
    const markRead = async () => {
      try {
        const token = await AsyncStorage.getItem('authToken');
        if (token) {
          await markReadApi(token, Number(conversation.id));
        }
      } catch (err) {
        console.log('Mark read error:', err);
      }
    };

    markRead();
  }, [conversation.id]);


  // ─────────────────────────────
  // 2. SEND MESSAGE
  // ─────────────────────────────
  const sendMessage = async () => {
    const text = inputText.trim();
    if (!text) return;

    const tempId = `temp_${Date.now()}`;

    const tempMessage: Message = {
      id: tempId,
      text,
      senderId: 'me',
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'sending',
    };

    setMessages(prev => [...prev, tempMessage]);
    setInputText('');

    setTimeout(() => {
      listRef.current?.scrollToEnd({ animated: true });
    }, 100);

    try {
      const token = await AsyncStorage.getItem('authToken');
      if (!token) return;

      await sendMessageApi(token, Number(conversation.id), text);

      setMessages(prev =>
        prev.map(m =>
          m.id === tempId ? { ...m, status: 'sent' } : m
        )
      );

    } catch (err) {
      console.log('Send error:', err);
    }
  };

  // ─────────────────────────────
  // MESSAGE UI
  // ─────────────────────────────
  const MessageBubble = ({ message }: { message: Message }) => {
    const isMe = message.senderId === 'me';

    const ticks: Record<string, string> = {
      sending: '🕐',
      sent: '✓',
      delivered: '✓✓',
      read: '✓✓',
    };

    return (
      <View style={[
        chatStyles.bubbleWrap,
        isMe ? chatStyles.bubbleWrapMe : chatStyles.bubbleWrapOther,
      ]}>
        <View style={[
          chatStyles.bubble,
          isMe ? chatStyles.bubbleMe : chatStyles.bubbleOther,
        ]}>
          <Text style={[
            chatStyles.bubbleText,
            isMe ? chatStyles.bubbleTextMe : chatStyles.bubbleTextOther,
          ]}>
            {message.text}
          </Text>
        </View>

        <View style={chatStyles.bubbleMeta}>
          <Text style={chatStyles.bubbleTime}>{message.timestamp}</Text>
          {isMe && (
            <Text style={[
              chatStyles.bubbleTick,
              { color: message.status === 'read' ? Colors.primaryLight : Colors.textDim }
            ]}>
              {ticks[message.status] || ''}
            </Text>
          )}
        </View>
      </View>
    );
  };

  // ─────────────────────────────
  // UI
  // ─────────────────────────────
  const isAvatarUrl = conversation.avatar && (conversation.avatar.startsWith('http') || conversation.avatar.includes('/'));

  return (
    <KeyboardAvoidingView
      style={chatStyles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* HEADER */}
      <View style={[chatStyles.header, chatDynamic.header(insets.top)]}>
        <TouchableOpacity style={chatStyles.backBtn} onPress={onBack}>
          <Icon name="chevron-left" size={16} color={Colors.text} />
        </TouchableOpacity>

        <View style={chatStyles.headerAvatar}>
          {isAvatarUrl ? (
            <Image source={{ uri: conversation.avatar }} style={chatStyles.headerAvatarImage} />
          ) : (
            <Text style={chatStyles.headerAvatarEmoji}>{conversation.avatar || '👤'}</Text>
          )}
        </View>

        <View style={chatStyles.headerInfo}>
          <Text style={chatStyles.headerName}>{conversation.name}</Text>
          <Text style={chatStyles.headerStatus}>
            {conversation.online ? 'Online' : 'Offline'}
          </Text>
        </View>

        <TouchableOpacity style={chatStyles.backBtn}>
          <Icon name="phone" size={18} color={Colors.text} />
        </TouchableOpacity>
      </View>

      {/* CHAT LIST */}
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <MessageBubble message={item} />}
        onContentSizeChange={() =>
          listRef.current?.scrollToEnd({ animated: false })
        }
        contentContainerStyle={chatStyles.messageList}
        showsVerticalScrollIndicator={false}
      />

      {/* INPUT */}
      <View style={[chatStyles.inputBar, chatDynamic.inputBar(insets.bottom)]}>
        <View style={chatStyles.inputWrap}>
          <TextInput
            style={chatStyles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Type message..."
            placeholderTextColor={Colors.textDim}
            multiline
          />
        </View>

        <TouchableOpacity style={chatStyles.sendBtn} onPress={sendMessage}>
          <Icon
            name={inputText.trim() === '' ? 'microphone' : 'paper-plane'}
            size={18}
            color="#fff"
          />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}