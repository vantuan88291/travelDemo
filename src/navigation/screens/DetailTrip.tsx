import { Text } from '@react-navigation/elements';
import {StaticScreenProps, useNavigation} from '@react-navigation/native';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {TripData} from "../../store/tripStore";

type Props = StaticScreenProps<{
    item: TripData;
}>;

export function DetailTrip({ route }: Props) {
    const data = route.params?.item
    const navigation = useNavigation();
    const onUpdateItem = () => {
        navigation.navigate("TripAction", {item: data, type: "edit"})
    }
    return (
        <View style={styles.container}>
            <Image source={{uri: data?.coverImage}} style={styles.cover}/>
            <Text>{data?.description}</Text>
            <Text>{`Time: ${data?.startDate} - ${data?.endDate}`}</Text>
            <Text>{data?.description}</Text>
            <TouchableOpacity onPress={onUpdateItem}>
                <Text>{"Update"}</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        gap: 10,
        padding: 10,
    },
    cover: {
        width: "100%",
        height: 250
    }
});
