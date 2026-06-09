import { createReducer, on } from "@ngrx/store"
import { createProductFailure, createProductRequest, createProductSuccess, deleteProductFailure, deleteProductRequest, deleteProductSuccess, findProductByCategoryFailure, findProductByCategoryRequest, findProductByCategorySuccess, findProductByIdFailure, findProductByIdRequest, findProductByIdSuccess, recentllyAddedProducts, recentllyAddedProductsFailure, recentllyAddedProductsSuccess } from "./product.action"
import { state } from "@angular/animations"



export interface ProductState {
    products: any[]; // Define the type of 'products' as per your requirement
    product: any | null; // Define the type of 'selectedProduct' as per your requirement
    loading: boolean;
    error: string | null;
    content: any[];
    recent: any[];
}

const initialState: ProductState = {
    products: [],
    loading: false,
    error: null,
    product: null,
    content: [],
    recent: []
}

export const productReducer = createReducer(
    initialState,

    on(findProductByCategoryRequest, findProductByIdRequest, deleteProductRequest, createProductRequest, recentllyAddedProducts, (state) => ({
        ...state,
        loading: true,
        error: null,
    })),

    on(findProductByCategoryFailure, findProductByIdFailure, deleteProductFailure, createProductFailure, recentllyAddedProductsFailure, (state, { error }) => ({
        ...state,
        loading: false,
        error: error
    })),

    on(findProductByCategorySuccess, (state, { payload }) => ({
        ...state,
        products: payload,
        content: payload.content,
        loading: false
    })),

    on(findProductByIdSuccess, (state, { payload }) => ({
        ...state,
        product: payload,
        loading: false
    })),

    on(deleteProductSuccess, (state, { payload }) => ({
        ...state,
        content: state.content.filter((product) => product.id !== payload),
        recent: state.recent.filter((product) => product.id !== payload),
        loading: false
    })),

    on(createProductSuccess, (state, { payload }) => ({
        ...state,
        products: [...state.products, payload],
        loading: false,
    })),

    on(recentllyAddedProductsSuccess, (state, { payload }) => ({
        ...state,
        loading: false,
        recent: payload
    })),


)