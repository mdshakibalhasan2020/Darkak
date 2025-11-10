import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Svg, Path } from 'react-native-svg';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/RootNavigation';

type NavigationProp = StackNavigationProp<RootStackParamList>;

interface Tab {
  name: keyof RootStackParamList;
  icon: string;
}

const BottomNavigation: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [active, setActive] = useState<keyof RootStackParamList>('Home');

  const tabs: Tab[] = [
    { name: 'Home', icon: 'home' },
    { name: 'Shop', icon: 'bag-handle' },
    { name: 'Cart', icon: 'cart' },
    { name: 'Favorites', icon: 'heart' },
    { name: 'Profile', icon: 'person' },
  ];

  return (
    <View style={styles.container}>
      {/* Curved background */}
      <Svg width="100%" height="60" viewBox="0 0 100 30" style={styles.curve}>
        <Path fill="#001233" d="M0,30 Q25,0 50,30 T100,30 Z" />
      </Svg>

      <View style={styles.tabContainer}>
        {tabs.map((tab) => {
          const isFocused = active === tab.name;
          return (
            <TouchableOpacity
              key={tab.name}
              onPress={() => {
                setActive(tab.name);
                navigation.navigate(tab.name);
              }}
              style={styles.tab}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.iconWrapper,
                  isFocused && styles.activeIconWrapper,
                ]}
              >
                <Icon
                  name={isFocused ? tab.icon : `${tab.icon}-outline`}
                  size={24}
                  color={isFocused ? '#fff' : '#ccc'}
                />
              </View>
              <Text
                style={[
                  styles.label,
                  { color: isFocused ? '#fff' : '#ccc' },
                ]}
              >
                {tab.name.toUpperCase()}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default BottomNavigation;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 75,
    backgroundColor: '#001233',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  curve: {
    position: 'absolute',
    top: -15,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: '100%',
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    borderRadius: 50,
    padding: 0,
  },
  activeIconWrapper: {
    backgroundColor: '#6C8CFF',
    padding: 10,
  },
  label: {
    fontSize: 12,
    marginTop: 3,
  },
});
