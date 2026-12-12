
import { api } from "@/lib/api";
import {  DashboardState, DashboardType } from "@/types/apiTypes";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState: DashboardState = {
    orderPie: null,
    loading: false,
    error: null
}

// function to get all clients
export const getDashboardData = createAsyncThunk<
    DashboardType,
    string | undefined,
    {rejectValue: string}
>(
    'dashboard/getDashboardData',
    async(filter, {rejectWithValue})=>{
        try {

            const {data} = await api.get(`admin/dashboard?period=${filter}`) 

            return data 

        } catch (error : any) {
            return rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

const dashboardSlice = createSlice({
    name: 'dashboard',
    initialState,
    reducers:{},

    extraReducers: (builder) =>{
        builder
            .addCase(getDashboardData.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(getDashboardData.fulfilled, (state, action) =>{
                state.loading = false
                state.orderPie = action.payload
            })

            .addCase(getDashboardData.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })
    }
})

export default dashboardSlice.reducer