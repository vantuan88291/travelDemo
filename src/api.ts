import axios from 'axios';
import {TripData} from "./store/tripStore";
const baseUrl = 'http://localhost:3100/api/';

export const fetchListTrip = async () => {
    const url = `${baseUrl}trip-list`;
    const response = await axios.get(url);
    return response.data;
};
