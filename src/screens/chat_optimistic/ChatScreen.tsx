import React, { useState } from 'react';
import { View, TextInput, Button, FlatList, Text } from 'react-native';
import { useMutation, useQueryClient } from '@tanstack/react-query';

async function sendMessageApi(newMessage: string): Promise<{ id: string; text: string }> {
    return new Promise((resolve, reject) =>
        setTimeout(() => {
            if (Math.random() > 0.2) resolve({ id: Date.now().toString(), text: newMessage });
            else reject('Failed to send');
        }, 1000)
    );
}

export default function ChatScreen() {
    const [message, setMessage] = useState('');
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: sendMessageApi,
        onMutate: async (newMessage: string) => {
            await queryClient.cancelQueries({ queryKey: ['messages'] });
            const previousMessages = queryClient.getQueryData<any[]>(['messages']) || [];
            const optimisticMsg = {
                id: 'temp-' + Date.now(),
                text: newMessage,
                pending: true
            };
            queryClient.setQueryData(['messages'], [...previousMessages, optimisticMsg]);
            return { previousMessages };
        },
        onError: (err: Error, newMessage: string, context: { previousMessages: any[] } | undefined) => {
            if (context?.previousMessages) {
                queryClient.setQueryData(['messages'], context.previousMessages);
            }
            console.error('Failed to send message:', err.message);
        },
        onSuccess: (savedMessage: { id: string; text: string }) => {
            queryClient.setQueryData<any[]>(['messages'], (old = []) =>
                old.map((msg) => (msg.id.startsWith('temp-') ? { ...savedMessage, pending: false } : msg))
            );
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['messages'] });
        },
    });

    const messages = queryClient.getQueryData<any[]>(['messages']) || [];

    return (
        <View style={{ flex: 1, padding: 20 }}>
            <FlatList
                data={messages}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <Text style={{ opacity: item.pending ? 0.5 : 1 }}>{item.text}</Text>
                )}
            />
            <TextInput
                value={message}
                onChangeText={setMessage}
                placeholder="Type message..."
                style={{ borderWidth: 1, marginBottom: 8, padding: 8 }}
            />
            <Button title="Send" onPress={() => mutation.mutate(message)} />
        </View>
    );
}
