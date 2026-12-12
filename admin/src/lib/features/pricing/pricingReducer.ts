
import { api } from "@/lib/api";
import { ApiClientArgsType, ClientDataTable, EditPricingDto, PriceType, PricingState } from "@/types/apiTypes";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState: PricingState = {
    pricings: [],
    loading: false,
    error: null
}

// function to get all clients
export const getPricing = createAsyncThunk(
    'pricing/getPricing',
    async(_, thunkApi)=>{
        try {

            const {data} = await api.get('pricing') 

            if (!data.success) {
                throw new Error('failed to fetch clients')
            }

            return data.services as PriceType[]
            

        } catch (error : any) {
            return thunkApi.rejectWithValue(error.message || 'network error')
        }
    }
)

// function to update a pricing
export const editPricing = createAsyncThunk<
    {success: boolean, message: string},
    {id: string, dto: EditPricingDto},
    {rejectValue: string}
>(
    'pricing/editPricing',
    async(payload, {rejectWithValue})=>{
        try {

            const {data} = await api.patch(`pricing/${payload.id}`, payload.dto) 

            if (!data.success) {
                throw new Error('failed to fetch service')
            }

            return data
            

        } catch (error : any) {
            return rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

const pricingSlice = createSlice({
    name: 'pricing',
    initialState,
    reducers:{},

    extraReducers: (builder) =>{
        builder
            .addCase(getPricing.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(getPricing.fulfilled, (state, action) =>{
                state.loading = false
                state.pricings = action.payload
            })

            .addCase(getPricing.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })
    }
})

export default pricingSlice.reducer