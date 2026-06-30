    import axios from "axios";

    export type Diary = {
        id: number;
        createdDate: number;
        emotionId: number;
        content: string;
    };

    export type DiaryRequest = {
        createdDate: number;
        emotionId: number;
        content: string;
    };

    export type DeleteDiaryResponse = {
        additionalProp1: string;
        additionalProp2: string;
        additionalProp3: string;
    };

    const api = axios.create({
        baseURL: "http://3.34.8.218:8080",
    });

    // 목록 조회
    export const getDiaries = async (month: string) => {
        try {
            const res = await api.get<Diary[]>("/api/diaries", {
                params: { month },
            });
            return res.data;
        } catch (e) {
            console.log(e);
        } finally {
            console.log("end")
        }
    };

    // 단건 조회
    export const getDiary = async (id: number) => {
        try {
            const res = await api.get<Diary[]>("/api/diaries", {
                params: { month },
            });
            return res.data;
        } catch (e) {
            console.log(e);
        } finally {
            console.log("end")
        }
        };

    // 생성
    export const createDiary = async (data: DiaryRequest) => {
        try {
        const res = await api.post<Diary>("/api/diaries", data);
        return res.data;
        } catch (e) {
            console.log(e);
        } finally {
            console.log("end")
        }
    };

    // 수정
    export const updateDiary = async (id: number, data: DiaryRequest) => {
        try {
        const res = await api.put<Diary>(`/api/diaries/${id}`, data);
        return res.data;
        } catch (e) {
            console.log(e);
        } finally {
            console.log("end")
        }
    };

    // 삭제
    export const deleteDiary = async (id: number) => {
        try {
        const res = await api.delete<DeleteDiaryResponse>(`/api/diaries/${id}`);
        return res.data;
        } catch (e) {
            console.log(e);
        } finally {
            console.log("end")
        }
    };