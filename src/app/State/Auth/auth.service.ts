import { Injectable } from "@angular/core";

import { HttpClient } from "@angular/common/http";
import { Store } from "@ngrx/store";
import { catchError, map, of } from "rxjs";
import { loginFailure, loginSuccess, registerFailure, registerSuccess } from "./auth.action";
import { BASE_API_URL } from "../../config/api";
import { UserService } from "../User/user.service";

@Injectable({
    providedIn:'root'
})

export class AuthService{
    private apiUrl = BASE_API_URL + "/auth";    //will be used for login and register of this api

    constructor(
        private http:HttpClient, 
        private store:Store,
        private userService:UserService
    ){}      //httpclient- used for calling the api,store- used for dispatching our created actions

    login(loginData:any){
        return this.http.post(`${this.apiUrl}/signin`,loginData).pipe(
            map((user:any)=>{
               console.log('login user',user);
               if(user.jwt){
                localStorage.setItem('jwt',user.jwt);
                this.userService.getUserProfile();      //called for getting the full data cause we had only jwt not full user profile
               }
                return loginSuccess(user)
            }),
            catchError((error)=>{
                 return of(
                    loginFailure(
                        error.response && error.response.data.message ? 
                            error.response.data.message : error.message
                    )
                 )
            })
        ).subscribe((action)=>this.store.dispatch(action))             //for storing it in reducer we subscribing it, it means whether it returns loginSucces or loginFailure's Payload will get stored in the reducer
    }

    register(user:any){
        return this.http.post(`${this.apiUrl}/signup`,user).pipe(
            map((user:any)=>{
               console.log('register user',user);
               if(user.jwt){
                localStorage.setItem('jwt',user.jwt);
               }
                return registerSuccess(user)
            }),
            catchError((error)=>{
                 return of(
                    registerFailure(
                        error.response && error.response.data.message ? 
                            error.response.data.message : error.message
                    )
                 )
            })
        ).subscribe((action)=>this.store.dispatch(action))             //for storing it in reducer we subscribing it, it means whether it returns loginSucces or loginFailure's Payload will get stored in the reducer
    }
}
