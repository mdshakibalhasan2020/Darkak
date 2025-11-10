import React from 'react';
import { View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import BottomNavigation from './BottomNavigation';
import HomeScreen from '../screens/homeScreen/HomeScreen';
import shopScreen from '../screens/shopScreen/shopScreen';
import cartScreen from '../screens/cartScreen/CartScreen';
import FavoritesScreen from '../screens/favoritesScreen/FavoritesScreen';
import ProfileScreen from '../screens/profileScreen.tsx/ProfileScreen';

export type RootStackParamList = {
  Home: undefined;
  Shop: undefined;
  Cart: undefined;
  Favorites: undefined;
  Profile: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const RootNavigation = () => {
  return (
    <View style={styles.container}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Shop" component={shopScreen} />
          <Stack.Screen name="Cart" component={cartScreen} />
          <Stack.Screen name="Favorites" component={FavoritesScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
        </Stack.Navigator>
      </NavigationContainer>

      {/* Persistent curved bottom bar */}
      <BottomNavigation />
    </View>
  );
};

export default RootNavigation;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
