import React, { useState, useEffect } from 'react';
import {
  FlatList,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { chatListDynamic, chatListStyles } from '../styles/ChatListScreen.styles';
import { Conversation } from '../types';
import Icon from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAllUsers } from '../services/chatService';
import Colors from '../constants/colors';

interface Props {
  onOpenChat: (conversation: Conversation) => void;
}

function UserRow({
  item,
  onPress,
  onLongPress,
}: {
  item: Conversation;
  onPress: () => void;
  onLongPress: () => void;
}) {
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
          <Text style={chatListStyles.contactName}>
            {item.name}
          </Text>
        </View>
        <View style={chatListStyles.rowBottom}>
          <Text style={chatListStyles.lastMsg} numberOfLines={1}>
            {item.online ? 'Active now' : 'Offline'}
          </Text>
        </View>
      </View>
      <Icon name="chevron-right" size={14} color={Colors.textDim} />
    </TouchableOpacity>
  );
}

export default function UserListScreen({ onOpenChat }: Props) {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const [users, setUsers] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllUsers = async () => {
      try {
        const token = await AsyncStorage.getItem('authToken');
        if (token) {
          const res = await getAllUsers(token);
          const data = Array.isArray(res) ? res : (res as any)?.data || [];

          const formatted: Conversation[] = data.map((item: any) => ({
            id: String(item.id),
            name: item.name || 'Unknown User',
            avatar: item.image || item.avatar_url || item.avatar || '👤',
            online: !!item.online,
            lastMessage: '',
            lastTime: '',
            unreadCount: 0,
            messages: [],
          }));

          setUsers(formatted);
        }
      } catch (error) {
        console.error('Failed to fetch all users', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAllUsers();
  }, []);

  const filtered = users.filter(u =>
    u.name && u.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleDeleteUser = (id: string) => {
    Alert.alert(
      'Remove Member',
      'Are you sure you want to remove this member from your directory?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          style: 'destructive',
          onPress: () => {
            setUsers(prev => prev.filter(u => u.id !== id));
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
          <Text style={chatListStyles.appTitle}>Directory</Text>
          <Text style={chatListStyles.headerSub}>
            {users.length} members in total
          </Text>
        </View>
      </View>

      {/* Search */}
      <View style={chatListStyles.searchWrap}>
        <Icon name="search" size={24} color="#666" style={chatListStyles.searchIcon} />
        <TextInput
          style={chatListStyles.searchInput}
          placeholder="Search members…"
          placeholderTextColor="#555870"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <Text style={chatListStyles.sectionLabel}>All Users</Text>

      {/* User list */}
      {loading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={{ color: Colors.textMuted, marginTop: 12 }}>Fetching members...</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <UserRow 
              item={item} 
              onPress={() => onOpenChat(item)} 
              onLongPress={() => handleDeleteUser(item.id)}
            />
          )}
          ItemSeparatorComponent={() => <View style={chatListStyles.separator} />}
          contentContainerStyle={chatListDynamic.list(insets.bottom)}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}
