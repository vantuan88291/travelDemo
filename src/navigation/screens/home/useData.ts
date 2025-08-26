import {useEffect} from "react";
import {useTrips} from "../../../store/tripStore";
import {useNavigation} from "@react-navigation/native";

export const useData = () => {
    const listTrips = useTrips(state => state.data)
    const loadTrips = useTrips(state => state.getTripData)
    const navigation = useNavigation();

    const onCreateItem = () => {
        navigation.navigate("TripAction", {type: "create"})
    }
    useEffect(() => {
        loadTrips()
    }, []);
    return {
        listTrips,
        onCreateItem,
        loadTrips
    }
}
