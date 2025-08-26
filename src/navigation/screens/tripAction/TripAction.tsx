import {Text} from '@react-navigation/elements';
import {StaticScreenProps} from '@react-navigation/native';
import {StyleSheet, View, TextInput, TouchableOpacity} from 'react-native';
import {TripData} from "../../../store/tripStore";
import {ActionProps, useAction} from "./useAction";
import {Controller} from "react-hook-form";

export function TripAction({route}: ActionProps) {
    const {control, errors, handleSubmit, onSubmit, isValid} = useAction(route)
    return (
        <View style={styles.container}>
            <Controller
                control={control}
                name="title"
                rules={{required: "Title is required"}}
                render={({field: {onChange, value}}) => (
                   <View>
                       <TextInput
                           placeholder={"Title"}
                           onChangeText={onChange}
                           value={value}
                           style={styles.input}/>
                       <Text>{"error"}</Text>
                   </View>
                )}
            />
            <Controller
                control={control}
                name="startDate"
                rules={{required: "Start time is required"}}
                render={({field: {onChange, value}}) => (
                    <TextInput
                        placeholder={"Start time"}
                        onChangeText={onChange}
                        value={value}
                        style={styles.input}/>
                )}
            />
            <Controller
                control={control}
                name="endDate"
                rules={{required: "End time is required"}}
                render={({field: {onChange, value}}) => (
                    <TextInput
                        placeholder={"End time"}
                        onChangeText={onChange}
                        value={value}
                        style={styles.input}/>
                )}
            />
            <Controller
                control={control}
                name="description"
                rules={{required: "Description is required"}}
                render={({field: {onChange, value}}) => (
                    <TextInput
                        placeholder={"Description"}
                        onChangeText={onChange}
                        value={value}
                        style={styles.input}/>
                )}
            />
            <TouchableOpacity disabled={!isValid} onPress={handleSubmit(onSubmit)}
                              style={[styles.submit, !isValid && {
                                  backgroundColor: "grey"
                              }]}>
                <Text>{"Submit"}</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        gap: 10,
        backgroundColor: "white",
        padding: 10
    },
    input: {
        width: "100%",
        height: 60,
        backgroundColor: "#f4f0f0",
        padding: 10
    },
    submit: {
        padding: 10,
        backgroundColor: "#dde7f4",
        alignItems: "center"
    }
});
