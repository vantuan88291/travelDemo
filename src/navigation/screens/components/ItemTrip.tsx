import {Image, StyleSheet, TouchableOpacity, View} from "react-native";
import {Text} from "@react-navigation/elements";
import {useNavigation} from "@react-navigation/native";
import {TripData} from "../../../store/tripStore";

export const ItemTrip = ({item}: { item: TripData }) => {
    const navigation = useNavigation();
    const onPressDetail = () => {
        navigation.navigate("DetailTrip", {item})
    }
    return (
        <TouchableOpacity onPress={onPressDetail} style={styles.container}>
            <Image style={styles.cover}
                   source={{uri: item?.coverImage}}/>
            <View style={styles.flex}>
                <Text>{item?.title}</Text>
                <Text>{item?.description}</Text>
                <Text>{`Time: ${item?.startDate} - ${item?.endDate}`}</Text>
            </View>
        </TouchableOpacity>
    )
}
const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        padding: 10,
        backgroundColor: "white",
    },
    cover: {
        width: 50,
        height: 50
    },
    flex: {flex: 1}
});
