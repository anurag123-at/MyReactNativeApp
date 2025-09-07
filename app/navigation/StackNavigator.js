// app/navigation/StackNavigator.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

import LoginScreen from '../screens/LoginScreen';
import PostScreen from '../screens/PostsScreen';
import DetailScreen from '../screens/DetailsScreen';
import CounterScreen from '../screens/CounterScreen';

const Stack = createStackNavigator();

export default function StackNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Posts"
          component={PostScreen}
          options={{ title: 'Posts List' }}
        />
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{ title: 'Post Detail' }}
        />
        <Stack.Screen
          name="Counter"
          component={CounterScreen}
          options={{ title: 'Counter App' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
