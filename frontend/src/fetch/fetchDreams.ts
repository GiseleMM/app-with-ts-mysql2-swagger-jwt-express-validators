import { IResponse } from "../interfaces/response.interface";
import { Dream } from "../models/dream.interface";

const API_DREAM = "http://localhost:8888/api/dreams";


export async function fetchListDreams(token: string): Promise<IResponse> {
    try {

        const result = await fetch(API_DREAM, {
            method: "GET",
            headers: {
                Authorization: 'Bearer ' + token,
            }
        });
        return await result.json();
    } catch (error) {
        return { ok: false, message: "Failed connection to database in list dreams", data: null, error };
    }
}

export async function fetchNewDream(token: string, dream: Dream): Promise<IResponse> {

    const options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token,
        },
        body: JSON.stringify(dream),
    };
    try {
        const result = await fetch(API_DREAM, options);
        return await result.json();
    } catch (error) {
        return { ok: false, message: "Failed connection to database in new dream", data: null, error };
    }
}
export async function fetchDeleteDream(token: string, dreamId: number): Promise<IResponse> {

    const options = {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token,
        }
    };
    try {
        const result = await fetch(API_DREAM+"/"+dreamId, options);
        return await result.json();
    } catch (error) {
        return { ok: false, message: "Failed connection to database in delete dream", data: null, error };
    }
}