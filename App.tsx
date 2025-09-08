import { NewAppScreen } from '@react-native/new-app-screen';
import React from 'react';
import FormScreen from './src/screens/form_validation/FormScreen';
import { StyleSheet, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChatProvider } from './src/screens/chat_example/ChatContext';
import { FormProvider } from './src/screens/form_validation/FormContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import InfinitePostsScreen from './src/screens/query_inifinite/InfinitePostsScreen';
import SearchScreen from './src/screens/chat_debounce/SearchScreen';
import ChatScreen from './src/screens/chat_optimistic/ChatScreen';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <FormProvider>
        <ChatProvider>
          <ChatScreen />
        </ChatProvider>
      </FormProvider>
    </QueryClientProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
