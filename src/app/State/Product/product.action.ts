import { createAction, props } from "@ngrx/store";

export const findProductByCategoryRequest = createAction('[Product] Find Products By Category Request');

export const findProductByCategorySuccess = createAction('[Product] Find Products By Category Success', props<{payload:any}>());

export const findProductByCategoryFailure = createAction('[Product] Find Products By Category Failure', props<{error:any}>());



export const findProductByIdRequest = createAction('[Product] Find Products By Id Request');

export const findProductByIdSuccess = createAction('[Product] Find Products By Id Success', props<{payload:any}>());

export const findProductByIdFailure = createAction('[Product] Find Products By Id Failure', props<{error:any}>());



export const deleteProductRequest = createAction('[Product] Delete Product Request',props<{ productId: string }>());

export const deleteProductSuccess = createAction('[Product] Delete Product Success',props<{ payload: any }>());

export const deleteProductFailure = createAction('[Product] Delete Product Failure',props<{ error: any }>());



export const createProductRequest = createAction('[Product] Create Product Request',props<{ product: any }>());

export const createProductSuccess = createAction('[Product] Create Product Success',props<{ payload: any }>());

export const createProductFailure = createAction('[Product] Create Product Failure',props<{ error: any }>());



export const recentllyAddedProducts = createAction('[Product] Recentlyy Added Product Success');

export const recentllyAddedProductsSuccess= createAction('[Product] Recentlly Added Product Success',props<{payload:any}>());

export const recentllyAddedProductsFailure= createAction('[Product] Recentlly Added Product Failure',props<{error:any}>());