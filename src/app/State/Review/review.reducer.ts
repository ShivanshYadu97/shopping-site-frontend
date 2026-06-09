import { createReducer, on } from "@ngrx/store";
import { findReviewByProductIdSuccess, createReviewSuccess, findReviewByProductIdFailure, createReviewFailure } from "./review.action";



export interface ReviewState {
    reviews: any[]; // Define the type of 'products' as per your requirement
    loading: Boolean,
    error: any
}

export const initialState: ReviewState = {
    reviews: [],
    loading: false,
    error: null
};

export const reviewReducer = createReducer(
    initialState,

    on(findReviewByProductIdSuccess, (state, { payload }) => ({
        ...state,
        reviews: payload,
        loading: false,
    })),


    on(createReviewSuccess, (state, { payload }) => ({
        ...state,
        reviews: [...state.reviews, payload],
        loading: false,
    })),



    on(findReviewByProductIdFailure, createReviewFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error: error,
    })),
);