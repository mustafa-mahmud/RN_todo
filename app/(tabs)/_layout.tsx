import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const TabsLayout = () => {
  ///////////////////////////////////////////////////
  return (
    <Tabs
      screenOptions={{
        headerShadowVisible: false,
        headerStyle: {
          backgroundColor: '#EB4C4C',
        },
        tabBarStyle: {
          backgroundColor: '#EB4C4C',
          borderTopWidth: 0,
          elevation: 0,
          shadowColor: 'transparent',
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarActiveTintColor: '#ffffff',
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="home"
              size={24}
              color={focused ? '#ffffff' : '#FFA6A6'}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="list"
        options={{
          headerTitle: 'All Todo',
          tabBarActiveTintColor: '#ffffff',
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="list"
              size={24}
              color={focused ? '#ffffff' : '#FFA6A6'}
            />
          ),
          tabBarLabel: 'List',
        }}
      />
      <Tabs.Screen
        name="details/[id]"
        options={{
          headerTitle: 'Details',
          tabBarActiveTintColor: '#ffffff',
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="binoculars-outline"
              size={24}
              color={focused ? '#ffffff' : '#FFA6A6'}
            />
          ),
          tabBarLabel: 'Details',
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
