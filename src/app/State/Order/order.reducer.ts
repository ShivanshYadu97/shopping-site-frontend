import { createReducer, on } from "@ngrx/store"
import { confirmedOrderFailure, confirmedOrderRequest, confirmedOrderSuccess, createOrderFailure, createOrderRequest, createOrderSuccess, deleteOrderFailure, deleteOrderRequest, deleteOrderSuccess, deliverOrderFailure, deliverOrderRequest, deliverOrderSuccess, getAllOrdersFailure, getAllOrdersRequest, getAllOrdersSuccess, getOrderByIdFailure, getOrderByIdRequest, getOrderByIdSuccess, getOrderHistoryFailure, getOrderHistoryRequest, getOrderHistorySuccess, placeOrderFailure, placeOrderRequest, placeOrderSuccess, shipOrderSuccess } from "./order.action"
import { state } from "@angular/animations"

export interface OrderState {
    loading: Boolean,
    error: string | null,
    order: any | null,
    orders: any[]
}

export const initialState: OrderState = {
    loading: false,
    error: null,
    order: null,
    orders: []
}


export const orderReducer = createReducer(
    initialState,

    on(createOrderRequest, getOrderByIdRequest, getOrderHistoryRequest, getAllOrdersRequest, confirmedOrderRequest, placeOrderRequest, deliverOrderRequest, deleteOrderRequest, (state) => ({
        ...state,
        loading: true,
        error: null
    })),

    on(createOrderFailure, getOrderByIdFailure, getOrderHistoryFailure, getAllOrdersFailure, confirmedOrderFailure, placeOrderFailure, deliverOrderFailure, deleteOrderFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error: error
    })),


    on(createOrderSuccess, (state, { order }) => ({
        ...state,
        loading: false,
        order
    })),


    on(getOrderByIdSuccess, (state, { order }) => ({
        ...state,
        loading: false,
        order
    })),


    on(getOrderHistorySuccess, (state, { orders }) => ({
        ...state,
        loading: false,
        orders
    })),

    on(getAllOrdersSuccess, (state, { payload }) => ({
        ...state,
        loading: false,
        orders: payload,
    })),

    on(confirmedOrderSuccess, placeOrderSuccess, deliverOrderSuccess, shipOrderSuccess, (state, { payload }) => ({
        ...state,
        loading: false,
        orders: state.orders.map((order) => order.id === payload.id ? payload : order), //here old order from frontend getting replaced by new backend order
    })),

    on(deleteOrderSuccess, (state, { payload }) => ({
        ...state,
        loading: false,
        orders: state.orders.filter((order) => order.id !== payload),
    }))

)