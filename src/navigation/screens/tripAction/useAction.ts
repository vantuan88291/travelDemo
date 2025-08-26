import {StaticScreenProps, useNavigation} from "@react-navigation/native";
import {useEffect} from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import {TripData} from "../../../store/tripStore";
type FormData = {
    title: string;
    startDate: string;
    endDate: string;
    description: string;
};

export type ActionProps = StaticScreenProps<{
    data: TripData;
    type: "edit" | "create"
}>;

const schema = yup.object().shape({
    title: yup.string().min(3, "At least 3 characters").required("Title is required"),
    startDate: yup.string().min(6, "At least 6 characters").required("startDate is required"),
    endDate: yup.string().min(6, "At least 6 characters").required("endDate is required"),
    description: yup.string().optional(),
});
export const useAction = (route: ActionProps) => {
    const { control, handleSubmit, formState: { errors, isValid } } = useForm<FormData>({
        resolver: yupResolver(schema),
    });

    const onSubmit = (data: FormData) => {
        console.log("Form Data:", data);
    };


    return {
        control,
        handleSubmit,
        errors,
        onSubmit,
        isValid
    }
}
