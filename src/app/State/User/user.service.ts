import { Injectable } from "@angular/core";

import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Store } from "@ngrx/store";
import { catchError, map, of } from "rxjs";
import { getAllCustomersFailure, getAllCustomersSuccess, getUserProfileFailure, getUserProfileSuccess, logoutSuccess } from "./user.action";
import { BASE_API_URL } from "../../config/api";

@Injectable({
    providedIn: 'root'
})

export class UserService {
    private apiUrl = BASE_API_URL + "/api";    //will be used for login and register of this api
    headers: any;

    constructor(private http: HttpClient, private store: Store) {
        this.headers = new HttpHeaders().set("Authorization", `Bearer ${localStorage.getItem("jwt")}`);
    }      //httpclient- used for calling the api,store- used for dispatching our created actions

    getUserProfile() {
        const headers = new HttpHeaders().set("Authorization", `Bearer ${localStorage.getItem("jwt")}`);
        return this.http.get(`${this.apiUrl}/users/profile`, { headers }).pipe(
            map((user: any) => {
                console.log('user profile success', user);
                return getUserProfileSuccess({ userProfile: user })
            }),
            catchError((error) => {
                return of(
                    getUserProfileFailure(
                        error.response && error.response.data.message ?
                            error.response.data.message : error.message
                    )
                )
            })
        ).subscribe((action) => this.store.dispatch(action))             //for storing it in reducer we subscribing it, it means whether it returns loginSucces or loginFailure's Payload will get stored in the reducer
    }

    logout() {
        localStorage.removeItem("jwt");
        this.store.dispatch(logoutSuccess())
    }


    getAllCustomers() {
        const headers = new HttpHeaders()
            .set("Authorization", `Bearer ${localStorage.getItem("jwt")}`)
        return this.http.get(`${BASE_API_URL}/api/admin/users`, { headers }).pipe(
            map((data: any) => {
                console.log("get all users :", data)
                return getAllCustomersSuccess({ payload: data })
            }),
            catchError((error: any) => {
                console.error('Error getting user profile', error);
                return of(getAllCustomersFailure(error));
            })
        ).subscribe((action) => {
            console.log("action ", action)
            return this.store.dispatch(action)
        });
    }

}
