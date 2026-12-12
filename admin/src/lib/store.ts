import { configureStore } from "@reduxjs/toolkit"
import washersSlice from './features/washers/washersReducer'
import clientsSlice from './features/clients/clientsReducer'
import ordersSlice from './features/orders/ordersReducer'
import authSlice from './features/auth/authReducer'
import pricingSlice from './features/pricing/pricingReducer'
import dashboardSlice from './features/dashboard/dashboardReducer'
import adminSlice from './features/admin/adminReducer'
import privacySlice from './features/privacy/privacyReducer'
import paiementSlice from './features/paiements/paiementReducer'

export const makeStore = ()=>{
    return configureStore({
        reducer:{
            washers: washersSlice,
            clients: clientsSlice,
            orders: ordersSlice,
            auth: authSlice,
            pricing: pricingSlice,
            dashboard: dashboardSlice,
            admin: adminSlice,
            privacy: privacySlice,
            paiements: paiementSlice
        }
    })
}

//infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
// infer ther RootState and AppDispatch types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']