import { createAction, props } from "@ngrx/store";

export const login = createAction('[Auth] Login User', props<{ email: string, password: string }>());    
export const loginSuccess = createAction('[Auth] Login Success', props<{ user: any }>());
export const loginFailure = createAction('[Auth] Login Failure', props<{ error: any }>());

export const register = createAction('[Auth] Register User', props<{user:any}>());
export const registerSuccess = createAction('[Auth] Register Success',props<{user:any}>());
export const registerFailure = createAction('[Auth] Register Failure', props<{ error: any }>());
