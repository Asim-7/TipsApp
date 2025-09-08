import { useQuery } from '@tanstack/react-query';
import { View, Text, FlatList, ActivityIndicator, Button, StyleSheet } from 'react-native';

const fetchPosts = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    if (!response.ok) throw new Error('Network response was not ok');
    return response.json();
};

const PostsScreen = () => {
    const {
        data: posts,
        isLoading,
        error,
        refetch,
        isFetching,
    } = useQuery({
        queryKey: ['posts'],
        queryFn: fetchPosts,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });

    if (isLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.center}>
                <Text>Error: {error.message}</Text>
                <Button title="Retry" onPress={() => refetch()} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={posts}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.post}>
                        <Text style={styles.title}>{item.title}</Text>
                        <Text>{item.body}</Text>
                    </View>
                )}
                refreshing={isFetching}
                onRefresh={refetch}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10 },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    post: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#ccc' },
    title: { fontWeight: 'bold', marginBottom: 5 },
});

export default PostsScreen;