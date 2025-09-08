import { useInfiniteQuery } from '@tanstack/react-query';
import { View, Text, FlatList, ActivityIndicator, Button, StyleSheet } from 'react-native';

const fetchPosts = async ({ pageParam = 1 }) => {
    const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${pageParam}&_limit=10`
    );
    if (!response.ok) throw new Error('Network response was not ok');
    return response.json();
};

const InfinitePostsScreen = () => {
    const {
        data,
        isLoading,
        error,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        refetch,
        isFetching,
    } = useInfiniteQuery({
        queryKey: ['infinite-posts'],
        queryFn: fetchPosts,
        getNextPageParam: (lastPage, allPages) => {
            // Return next page number or undefined if no more pages
            return lastPage.length === 10 ? allPages.length + 1 : undefined;
        },
        initialPageParam: 1,
    });

    // Flatten all pages into a single array
    const posts = data?.pages.flatMap(page => page) || [];

    const loadMore = () => {
        if (hasNextPage && !isFetchingNextPage) {
            fetchNextPage();
        }
    };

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
                onEndReached={loadMore}
                onEndReachedThreshold={0.5}
                ListFooterComponent={
                    isFetchingNextPage ? (
                        <ActivityIndicator style={{ marginVertical: 20 }} />
                    ) : hasNextPage ? (
                        <Button title="Load More" onPress={loadMore} />
                    ) : (
                        <Text style={styles.noMore}>No more posts</Text>
                    )
                }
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
    noMore: { textAlign: 'center', padding: 20, color: 'gray' },
});

export default InfinitePostsScreen;