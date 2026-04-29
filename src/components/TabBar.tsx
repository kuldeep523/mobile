import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TABS } from '../data/mockData';
import { tabBarDynamic, tabBarStyles } from '../styles/TabBar.styles';
import Icon from 'react-native-vector-icons/FontAwesome';
interface Props {
  activeIndex: number;
  onPress: (index: number) => void;
}

export default function TabBar({ activeIndex, onPress }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[tabBarStyles.bar, tabBarDynamic.bar(insets.bottom)]}>
      {TABS.map((tab, i) => {
        const isActive = i === activeIndex;
        return (
          <TouchableOpacity
            key={tab.label}
            style={tabBarStyles.item}
            onPress={() => onPress(i)}
            activeOpacity={0.7}>
            {isActive && <View style={tabBarStyles.indicator} />}
            {/* <Text style={tabBarStyles.icon}>{tab.icon}</Text> */}
            <Icon name={tab.icon} size={24} color={isActive ? '#60a5fa' : '#666'} />
            <Text style={[tabBarStyles.label, isActive && tabBarStyles.labelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
