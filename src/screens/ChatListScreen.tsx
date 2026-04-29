import React, { useState, useEffect } from 'react';
import {
  Alert,
  FlatList,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { chatListDynamic, chatListStyles } from '../styles/ChatListScreen.styles';
import { Conversation } from '../types';
import Icon from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getUsers, deleteChatApi } from '../services/chatService';
import Colors from '../constants/colors';

interface Props {
  onOpenChat: (conversation: Conversation) => void;
  onLogout: () => void;
}

function ConversationRow({
  item,
  onPress,
  onLongPress,
}: {
  item: Conversation;
  onPress: () => void;
  onLongPress: () => void;
}) {
  const hasUnread = item.unreadCount > 0;
  return (
    <TouchableOpacity
      style={chatListStyles.row}
      activeOpacity={0.7}
      onPress={onPress}
      onLongPress={onLongPress}
    >
      {/* Avatar */}
      <View style={chatListStyles.avatarWrap}>
        {item.avatar && (item.avatar.startsWith('http') || item.avatar.includes('/')) ? (
          <Image
            source={{ uri: item.avatar }}
            style={chatListStyles.avatarImage}
            resizeMode="cover"
          />
        ) : (
          <Text style={chatListStyles.avatarEmoji}>{item.avatar || '👤'}</Text>
        )}
        {item.online && <View style={chatListStyles.onlineDot} />}
      </View>

      {/* Content */}
      <View style={chatListStyles.rowContent}>
        <View style={chatListStyles.rowTop}>
          <Text style={[chatListStyles.contactName, hasUnread && chatListStyles.contactNameUnread]}>
            {item.name}
          </Text>
          <Text style={[chatListStyles.timeText, hasUnread && chatListStyles.timeTextUnread]}>
            {item.lastTime}
          </Text>
        </View>
        <View style={chatListStyles.rowBottom}>
          <Text
            style={[chatListStyles.lastMsg, hasUnread && chatListStyles.lastMsgUnread]}
            numberOfLines={1}>
            {item.lastMessage}
          </Text>
          {hasUnread && (
            <View style={chatListStyles.unreadBadge}>
              <Text style={chatListStyles.unreadBadgeText}>{item.unreadCount}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function ChatListScreen({ onOpenChat, onLogout }: Props) {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = await AsyncStorage.getItem('authToken');
        if (token) {
          const res = await getUsers(token);
          // Handle both direct array and { data: [...] } wrapper
          const data = Array.isArray(res) ? res : (res as any)?.data || [];

          const formatted: Conversation[] = data.map((item: any) => ({
            id: String(item.id),
            name: item.name || 'Unknown User',
            avatar: item.image || item.avatar_url || item.avatar || '👤',
            online: !!item.online,
            lastMessage: item.last_message || item.lastMessage || 'No messages yet',
            lastTime: item.last_time || item.lastTime || '',
            unreadCount: Number(item.unread_count || item.unreadCount || 0),
            messages: [],
          }));

          setConversations(formatted);
        }
      } catch (error) {
        console.error('Failed to fetch users', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filtered = conversations.filter(c =>
    (c.name && c.name.toLowerCase().includes(search.toLowerCase())) ||
    (c.lastMessage && c.lastMessage.toLowerCase().includes(search.toLowerCase())),
  );

  const handleDeleteConversation = (id: string) => {
    Alert.alert(
      'Delete Conversation',
      'Are you sure you want to delete this conversation?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const token = await AsyncStorage.getItem('authToken');
              if (token) {
                await deleteChatApi(token, Number(id));
                setConversations(prev => prev.filter(c => c.id !== id));
              }
            } catch (err) {
              console.error('Delete chat error:', err);
              Alert.alert('Error', 'Failed to delete conversation');
            }
          }
        },
      ]
    );
  };

  return (
    <View style={chatListStyles.root}>
      {/* Header */}
      <View style={[chatListStyles.header, chatListDynamic.header(insets.top)]}>
        <View style={chatListStyles.headerLeft}>
          <Text style={chatListStyles.appTitle}>V-Connect</Text>
          <Text style={chatListStyles.headerSub}>
            {conversations.filter(c => c.online).length} contacts online
          </Text>
        </View>
        <View style={chatListStyles.headerRight}>
          <TouchableOpacity style={chatListStyles.iconBtn} activeOpacity={0.7}>
            <Icon name="bell" size={24} color="#666" style={chatListStyles.iconBtnText} />
          </TouchableOpacity>
          <TouchableOpacity
            style={chatListStyles.logoutBtn}
            activeOpacity={0.8}
            onPress={onLogout}>
            <Icon name="sign-out" size={20} color={chatListStyles.logoutIcon.color} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search */}
      <View style={chatListStyles.searchWrap}>
        {/* <Text style={chatListStyles.searchIcon}>🔍</Text> */}
        <Icon name="search" size={24} color="#666" style={chatListStyles.searchIcon} />
        <TextInput
          style={chatListStyles.searchInput}
          placeholder="Search chats…"
          placeholderTextColor="#555870"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <Text style={chatListStyles.sectionLabel}>Messages</Text>

      {/* Conversation list */}
      {loading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: Colors.textMuted }}>Loading chats...</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <ConversationRow
              item={item}
              onPress={() => onOpenChat(item)}
              onLongPress={() => handleDeleteConversation(item.id)}
            />
          )}
          ItemSeparatorComponent={() => <View style={chatListStyles.separator} />}
          contentContainerStyle={chatListDynamic.list(insets.bottom)}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* FAB */}
      <TouchableOpacity
        style={[chatListStyles.fab, chatListDynamic.fab(insets.bottom)]}
        activeOpacity={0.8}>
        <Text style={chatListStyles.fabText}>✏️</Text>
      </TouchableOpacity>
    </View>
  );
}
