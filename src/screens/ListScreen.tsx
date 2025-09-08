import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';

const sampleData: ListItemData[] = Array.from({ length: 1001 }, (_, i) => ({ id: i, name: `Item ${i.toString()}` }));

type ListItemData = {
    id: number,
    name: string
}

const CustomListItem = React.memo(({ item }: { item: ListItemData }) => {
    console.log(`Item: ${item.id}`);
    return (
        <View style={{ padding: 10 }}>
            <Text>Id: {item.id}</Text>
            <Text>Item: {item.name}</Text>
        </View>
    )
});

export default function ListScreen() {
    return (
        <SafeAreaView style={styles.conainter}>
            <FlatList
                keyExtractor={(item) => item.id.toString()}
                data={sampleData}
                initialNumToRender={50}
                maxToRenderPerBatch={50}
                renderItem={({ item }: { item: ListItemData }) => <CustomListItem item={item} />}
                getItemLayout={(_, index) => ({
                    length: 20,
                    offset: 20 * index,
                    index
                })}
                windowSize={10}
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    conainter: {
        flex: 1
    }
});