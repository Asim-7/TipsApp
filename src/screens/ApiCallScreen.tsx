import { View, Text, FlatList, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

type RemoteData = {
    userId: Number,
    id: Number,
    title: String,
    body: String
}

export default function ApiCallScreen() {

    const [apiData, setApiData] = useState<RemoteData[]>([]);
    const [loading, setLoading] = useState(false);
    const LIMIT = 10;

    const fetchApiData = async (start = 0) => {
        try {
            setLoading(true);
            const response = await fetch(`https://jsonplaceholder.typicode.com/posts?_start=${start}&_limit=${LIMIT}`);
            const data = await response.json();
            setApiData(prev => [...prev, ...data]);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApiData();
    }, []);

    const handleLoadMore = () => {
        if (!loading) {
            const nextStart = apiData.length;
            fetchApiData(nextStart);
        }
    };

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView>
                <FlatList
                    data={apiData}
                    keyExtractor={(item, _) => item.id.toString()}
                    renderItem={({ item }) => {
                        return (
                            <View>
                                <Text style={{ fontWeight: 'bold' }}>{item.title}</Text>
                                <Text>{item.body}</Text>
                            </View>
                        )
                    }}
                    // Ensure getItemLayout uses correct offset (length * index)
                    getItemLayout={(_, index) => ({
                        length: 100,
                        offset: 100 * index,
                        index
                    })}
                    // removeClippedSubviews={Platform.OS === 'android'}
                    initialNumToRender={10}
                    maxToRenderPerBatch={10}
                    windowSize={21}
                    scrollEventThrottle={16}
                    ItemSeparatorComponent={() => { return (<View style={{ height: 10 }} />) }}
                    ListEmptyComponent={<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                        <Text>No elements to show</Text>
                    </View>}
                    ListHeaderComponent={<Text style={{ marginBottom: 10, fontWeight: 'bold', fontSize: 20 }}>This is the header</Text>}
                    onEndReached={handleLoadMore}
                    onEndReachedThreshold={0.5}
                    ListFooterComponent={loading ? <Text>Loading...</Text> : null} />
            </SafeAreaView>
        </SafeAreaProvider>
    )
}