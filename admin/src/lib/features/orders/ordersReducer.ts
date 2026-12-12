
import { DashboardPeriodEnum, RoleString } from "@/enums";
import { api } from "@/lib/api";
import { ApiClientArgsType, ExportPayloadType, OrderState, OrdersType} from "@/types/apiTypes";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: OrderState = {
    orders: [],
    total: '',
    completed: '',
    pending: '',
    cancelled: '',
    loading: false,
    message:'',
    error: null,
    nextCursor:  null,
    hasMore: false
}

// function to get all orders
export const getOrders = createAsyncThunk(
    'orders/getOrders',
    async(_, thunkApi)=>{
        try {

            const {data} = await api.get('orders') 

            if (!data.success) {
                throw new Error('failed to fetch orders')
            }
            return data.data as OrdersType
            

        } catch (error : any) {
            return thunkApi.rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

export const getMoreOrders = createAsyncThunk(
    'orders/getMoreOrders',
    async(cursor: number | null, {rejectWithValue})=>{
        try {

            if(cursor === null) return

            const {data} = await api.get(`orders?cursor=${cursor}`) 

            return data.data as OrdersType
             
        } catch (error: any) {
            return rejectWithValue(error.response.data.message )
        }
    }
)

// function to get all orders
export const generateCsv = createAsyncThunk<
    any,
    {
        period: DashboardPeriodEnum,
        payload: ExportPayloadType
    },
    {rejectValue: string}
>(
    'orders/generateReport',
    async(arg, {rejectWithValue})=>{
        try {

            const response = await api.get(`export/csv?period=${arg.period}&payload=${arg.payload}`,{
                responseType: 'blob',
            }) 

            const url = window.URL.createObjectURL(response.data);

            const link = document.createElement('a');

            link.href = url;

            const now = Date.now()

            link.download = `commandes-${now}.csv`

            document.body.appendChild(link)

            link.click()

            link.remove()

            window.URL.revokeObjectURL(url);

        } catch (error : any) {
            return rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

export const generatePdf = createAsyncThunk<
    any,
    {
        period: DashboardPeriodEnum,
        payload: ExportPayloadType
    },
    {rejectValue: string}
>(
    'orders/generateReport',
    async(arg, {rejectWithValue})=>{
        try {

            const response = await api.get(`export/pdf?period=${arg.period}&payload=${arg.payload}`,{
                responseType: 'blob',
            }) 

            const url = window.URL.createObjectURL(response.data);

            const link = document.createElement('a');

            link.href = url;

            const now = Date.now()

            link.download = `commandes-${now}.pdf`

            document.body.appendChild(link)

            link.click()

            link.remove()

            window.URL.revokeObjectURL(url);

        } catch (error : any) {
            return rejectWithValue(error.response.data.message || 'network error')
        }
    }
)

// function to cancel an order 
export const cancelOrder = createAsyncThunk<
    {success: boolean, message: string},
    string,
    {rejectValue: string}
>(
    'order/cancelOrder',
    async(id, {rejectWithValue})=>{
        try {

            const {data} = await api.patch(`orders/cancel/${id}`,{cancelledBy: RoleString.ADMIN}) 


            if (!data.success) {
                throw new Error(data.message)
            }

            return data
            

        } catch (error : any) {
            console.log('catch from thunk: ', error)
            return rejectWithValue(error.response.data.message || 'network error')
        }
    }
)


const ordersSlice = createSlice({
    name: 'orders',
    initialState,
    reducers:{
    },

    extraReducers: (builder) =>{
        builder
            .addCase(getOrders.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(getOrders.fulfilled, (state, action) =>{
                state.loading = false
                state.total = action.payload.total
                state.completed = action.payload.completed
                state.pending = action.payload.pending
                state.cancelled = action.payload.cancelled
                state.orders = action.payload.orders
                state.nextCursor = action.payload.nextCursor
                state.hasMore = action.payload.hasMore
            })

            .addCase(getOrders.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })
            .addCase(getMoreOrders.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(getMoreOrders.fulfilled, (state, action) =>{
                state.loading = false
                if(action.payload){
                    state.total = action.payload.total
                    state.completed = action.payload.completed
                    state.pending = action.payload.pending
                    state.cancelled = action.payload.cancelled
                    state.orders = action.payload.orders
                    state.nextCursor = action.payload.nextCursor
                    state.hasMore = action.payload.hasMore
                }
            })

            .addCase(getMoreOrders.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })
            .addCase(cancelOrder.pending, (state) =>{
                state.loading = true
                state.error = null
            })

            .addCase(cancelOrder.fulfilled, (state, action) =>{
                state.loading = false
                state.message = action.payload.message
            })

            .addCase(cancelOrder.rejected, (state, action) =>{
                state.loading = false
                state.error = action.payload as string
            })
            
    }
})

export default ordersSlice.reducer