import { createReducer, on } from "@ngrx/store";
import { loginFailure, loginSuccess, registerFailure, registerSuccess } from "./auth.action";

const initialState = {
    user:null,
    loading:false,
    error:null
}

export const authReducer = createReducer(
    initialState,
    on(loginSuccess, (state,{user})=> ({...state, loading:false, error:null, user}) ),
    on(loginFailure, (state,{error})=> ({...state, loading:false, error:error}) ),

    on(registerSuccess, (state,{user})=> ({...state, loading:false, error:null, user}) ),
    on(registerFailure, (state,{error})=> ({...state, loading:false, error:error}) )
)
