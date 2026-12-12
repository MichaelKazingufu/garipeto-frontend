import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { isAxiosError } from "axios";
import { api } from "@/lib/api";
import {
    PaiementDataType,
    PaiementStateType,
    PrivacyContentResponse,
    PrivacyState,
    SimpleResponse,
    SubmitPrivacyDto
} from "@/types/apiTypes";
import { DashboardPeriodEnum } from "@/enums";

const initialState: PaiementStateType = {
    loading: false,
    error: null,
    totalRevenue: 0,
    totalPayments: 0,
    successPayments: 0,
    failedPayments: 0,
    pendingPayments: 0,
    payments: []
    

}

export const getPayements = createAsyncThunk<
    PaiementDataType,
    DashboardPeriodEnum,
    {rejectValue: string}
>(
    "paiements/getPayements",
    async(period, {rejectWithValue}) => {
        try {
            const {data} = await api.get(`paiements?period=${period}`)

            return data.data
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

const paiementSlice = createSlice({
    name: "paiements",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getPayements.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getPayements.fulfilled, (state, action) => {
               state.loading = false;
               state.totalRevenue = action.payload.totalRevenue
               state.totalPayments = action.payload.totalPayments
               state.successPayments = action.payload.successPayments
               state.failedPayments = action.payload.failedPayments
               state.pendingPayments = action.payload.pendingPayments
               state.payments = action.payload.payments
            })
            .addCase(getPayements.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || action.error.message || "Network error";
            })
    }
})

export default paiementSlice.reducer;
