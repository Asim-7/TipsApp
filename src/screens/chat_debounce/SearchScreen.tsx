import React, { useState, useEffect } from 'react';
import { TextInput, FlatList, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function fakeSearchApi(query: string): Promise<string[]> {
    return new Promise((resolve) =>
        setTimeout(() => resolve([query + ' result 1', query + ' result 2']), 500)
    );
}

export default function SearchScreen() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<string[]>([]);

    useEffect(() => {
        const timeout = setTimeout(() => {
            if (query) {
                fakeSearchApi(query).then(setResults);
            }
        }, 500); // debounce 500ms
        return () => clearTimeout(timeout);
    }, [query]);

    return (
        <SafeAreaProvider>
            <SafeAreaView>
                <TextInput
                    placeholder="Search..."
                    value={query}
                    onChangeText={setQuery}
                    style={{ borderWidth: 1, margin: 10, padding: 8 }}
                />
                <FlatList
                    data={results}
                    keyExtractor={(item) => item}
                    renderItem={({ item }) => <Text>{item}</Text>}
                />
            </SafeAreaView>
        </SafeAreaProvider>
    );
}
