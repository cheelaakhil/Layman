import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Animated, FlatList, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ChatBubble } from '../components/ChatBubble';
import { SuggestionChips } from '../components/SuggestionChips';
import { TypingIndicator } from '../components/TypingIndicator';
import { generateSuggestions, getLaymanResponse } from '../services/laymanService';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export const ChatScreen = ({ route, navigation }) => {
  const article = route.params?.article || {};
  const [messages, setMessages] = useState([
    { id: '1', role: 'assistant', text: "Hi, I'm Layman! What can I answer for you?" },
  ]);
  const [suggestions, setSuggestions] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const listRef = useRef(null);

  useEffect(() => {
    (async () => {
      const chips = await generateSuggestions(article);
      setSuggestions(chips);
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
    })();
  }, [article]);

  const sendMessage = async (text) => {
    const question = text.trim();
    if (!question || loading) return;

    const userMsg = { id: `${Date.now()}-u`, role: 'user', text: question };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setSuggestions([]);
    setLoading(true);

    try {
      const [reply, nextSuggestions] = await Promise.all([
        getLaymanResponse(article, question),
        generateSuggestions(article),
      ]);

      const botMsg = { id: `${Date.now()}-b`, role: 'assistant', text: reply };
      setMessages((prev) => [...prev, botMsg]);
      setSuggestions(nextSuggestions);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={88}
    >
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color={COLORS.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Ask Layman</Text>
        <View style={{ width: 24 }} />
      </View>

      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
        renderItem={({ item }) => <ChatBubble text={item.text} role={item.role === 'assistant' ? 'bot' : 'user'} />}
        ListFooterComponent={
          <>
            {loading && <TypingIndicator />}
            <Animated.View style={{ opacity: suggestions.length ? fadeAnim : 0 }}>
              {!!suggestions.length && <SuggestionChips items={suggestions} onSelect={sendMessage} />}
            </Animated.View>
            {!suggestions.length && !loading && (
              <Text style={styles.hint}>Ask me anything about this article and I will explain it simply.</Text>
            )}
          </>
        }
      />

      <View style={styles.inputWrap}>
        <TextInput
          style={styles.input}
          placeholder="Ask anything about this story"
          placeholderTextColor="#ccc"
          value={input}
          onChangeText={setInput}
          onSubmitEditing={() => sendMessage(input)}
          editable={!loading}
        />
        <Pressable style={[styles.send, loading && styles.sendDisabled]} onPress={() => sendMessage(input)} disabled={loading}>
          {loading ? (
            <ActivityIndicator size="small" color={COLORS.white} />
          ) : (
            <Text style={styles.sendText}>Send</Text>
          )}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    height: 56,
    borderBottomWidth: 1,
    borderBottomColor: '#F0D7C7',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  list: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: 110,
  },
  inputWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: '#F0D7C7',
    backgroundColor: COLORS.cream,
  },
  input: {
    flex: 1,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: '#fff',
    paddingHorizontal: SPACING.md,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  send: {
    marginLeft: SPACING.sm,
    height: 48,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.orangeDeep,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendDisabled: {
    opacity: 0.6,
  },
  sendText: {
    color: COLORS.white,
    fontWeight: '800',
    fontSize: 15,
  },
  hint: {
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
    marginTop: SPACING.sm,
    fontSize: 14,
  },
});
