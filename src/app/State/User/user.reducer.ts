import { createReducer, on } from "@ngrx/store";

import { state } from "@angular/animations";
import { getAllCustomers, getAllCustomersFailure, getAllCustomersSuccess, getUserProfile, getUserProfileFailure, getUserProfileSuccess, logoutSuccess } from "./user.action";

export interface UserState {
    userProfile: any;
    loading: boolean;
    error: any;
    customers: any[]
}

const initialState : UserState = {
    userProfile: null,
    loading: false,
    error: null,
    customers:[]
}

export const userReducer = createReducer(
    initialState,

    on(getUserProfile, getAllCustomers, (state) => ({
        ...state,
        loading: true,
        error: null
    })),

    on(getUserProfileFailure, getAllCustomersFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error: error
    })),

    on(getUserProfileSuccess, (state, { userProfile }) => ({
        ...state,
        loading: false,
        error: null,
        userProfile
    })),

    on(getAllCustomersSuccess, (state, { payload }) => ({
        ...state,
        error: null,
        loading: false,
        customers: payload
    })),


    on(logoutSuccess, () =>
        initialState
    ),




)