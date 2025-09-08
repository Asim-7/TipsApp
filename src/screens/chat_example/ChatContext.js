import React, { createContext, useContext, useState } from 'react';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
    const [messages, setMessages] = useState([
        { id: 1, text: 'Hello!', sender: 'bot' },
        { id: 2, text: 'Hi there!', sender: 'user' },
    ]);

    const sendMessage = (text) => {
        const newMessage = {
            id: Date.now(),
            text,
            sender: 'user',
        };
        setMessages(prev => [...prev, newMessage]);
    };

    return (
        <ChatContext.Provider value={{ messages, sendMessage }}>
            {children}
        </ChatContext.Provider>
    );
};

export const useChat = () => {
    const context = useContext(ChatContext);
    if (!context) {
        throw new Error('useChat must be used within ChatProvider');
    }
    return context;
};