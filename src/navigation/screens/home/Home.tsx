import {Text} from '@react-navigation/elements';
import {
    StyleSheet,
    View,
    FlatList,
    ListRenderItem,
    TouchableOpacity,
    RefreshControl
} from 'react-native';
import {ItemTrip} from "../components/ItemTrip";
import {useData} from "./useData";
import {TripData} from "../../../store/tripStore";

export function Home() {
    const {listTrips, onCreateItem, loadTrips} = useData()
    const renderItem: ListRenderItem<TripData> = ({item}) => <ItemTrip item={item}/>
    return (
        <View style={styles.container}>
            <FlatList
                refreshControl={
                    <RefreshControl refreshing={false} onRefresh={loadTrips}/>
                }
                ListEmptyComponent={<Text style={styles.empty}>{"No data found!"}</Text>}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                data={listTrips}
            />
            <TouchableOpacity onPress={onCreateItem} style={styles.createBtn}>
                <Text>{"Create"}</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    createBtn: {
        padding: 10,
        backgroundColor: "#ddd1d1",
        position: "absolute",
        bottom: 10,
        right: 10,
        borderRadius: 10
    },
    empty: {
        margin: 20,
        alignSelf: "center"
    }
});
