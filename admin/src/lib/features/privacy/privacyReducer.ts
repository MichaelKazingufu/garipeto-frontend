import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { isAxiosError } from "axios";
import { api } from "@/lib/api";
import {
    PrivacyContentResponse,
    PrivacyState,
    SimpleResponse,
    SubmitPrivacyDto
} from "@/types/apiTypes";

const initialState: PrivacyState = {
    loading: false,
    fetching: false,
    error: null,
    content: null
}

export const getPrivacy = createAsyncThunk<
    PrivacyContentResponse,
    void,
    {rejectValue: string}
>(
    "privacy/getPrivacy",
    async(_, {rejectWithValue}) => {
        try {
            const {data} = await api.get<PrivacyContentResponse>("privacy")

            return data
        } catch (error: unknown) {
            if (isAxiosError<{message?: string}>(error)) {
                return rejectWithValue(
                    error.response?.data?.message || error.message || "Network error"
                );
            }

            return rejectWithValue(
                error instanceof Error ? error.message : "Network error"
            );
        }
    }
)

export const submitPrivacy = createAsyncThunk<
    SimpleResponse,
    SubmitPrivacyDto,
    {rejectValue: string}
>(
    "privacy/submitPrivacy",
    async(body, {rejectWithValue}) => {
        try {
            const {data} = await api.patch<SimpleResponse>("privacy", body)

            return data;
        } catch (error: unknown) {
            if (isAxiosError<{message?: string}>(error)) {
                return rejectWithValue(
                    error.response?.data?.message || error.message || "Network error"
                );
            }

            return rejectWithValue(
                error instanceof Error ? error.message : "Network error"
            );
        }
    }
)

const privacySlice = createSlice({
    name: "privacy",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getPrivacy.pending, (state) => {
                state.fetching = true;
                state.error = null;
            })
            .addCase(getPrivacy.fulfilled, (state, action) => {
                state.fetching = false;
                state.content = action.payload.content;
            })
            .addCase(getPrivacy.rejected, (state, action) => {
                state.fetching = false;
                state.error = action.payload || action.error.message || "Network error";
            })
            .addCase(submitPrivacy.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(submitPrivacy.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(submitPrivacy.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || action.error.message || "Network error";
            });
    }
})

export default privacySlice.reducer;
