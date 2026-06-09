import { Injectable } from "@angular/core";
import { BASE_API_URL } from "../../config/api";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { Store } from "@ngrx/store";
import { ActivatedRoute, Router } from "@angular/router";
import { catchError, map, of } from "rxjs";
import { createProductFailure, createProductSuccess, deleteProductFailure, deleteProductSuccess, findProductByCategoryFailure, findProductByCategorySuccess, findProductByIdFailure, findProductByIdSuccess, recentllyAddedProductsFailure, recentllyAddedProductsSuccess } from "./product.action";


@Injectable({
    providedIn: 'root'
})


export class ProductService {
    API_BASE_URL = BASE_API_URL;

    private getHeader(): HttpHeaders {
        const token = localStorage.getItem("jwt");
        return new HttpHeaders().set("Authorization", `Bearer ${token}`);
    }

    constructor(
        private store: Store,
        private http: HttpClient,
        private router: Router,
        private route: ActivatedRoute
    ) { }


    findProductsByCategory(reqData: any) {
        const {
            colors,
            sizes,
            minPrice,
            maxPrice,
            minDiscount,
            category,
            stock,
            sort,
            pageNumber,
            pageSize
        } = reqData;

        let params = new HttpParams()
            .set('color', colors)
            .set('size', sizes)
            .set('minPrice', minPrice)
            .set('maxPrice', maxPrice)
            .set('minDiscount', minDiscount)
            .set('category', category)
            .set('stock', stock)
            .set('sort', sort)
            .set('pageNumber', pageNumber)
            .set('pageSize', pageSize);


        const headers = this.getHeader();

        return this.http.get(`${this.API_BASE_URL}/api/products`, { headers, params }).pipe(
            map((data: any) => {
                console.log("products data", data);
                return findProductByCategorySuccess({ payload: data });
            }),
            catchError((error: any) => {
                return of(
                    findProductByCategoryFailure(
                        error.response && error.response.data.message ?
                            error.response.data.message : error.message
                    )
                )
            })
        ).subscribe((action) => this.store.dispatch(action));

    }

    findProductsById(productId: any) {

        const headers = this.getHeader();

        return this.http.get(`${this.API_BASE_URL}/api/products/id/${productId}`, { headers }).pipe(
            map((data: any) => {
                console.log("product details", data);
                return findProductByIdSuccess({ payload: data });
            }),
            catchError((error: any) => {
                return of(
                    findProductByIdFailure(
                        error.response && error.response.data.message ?
                            error.response.data.message : error.message
                    )
                )
            })
        ).subscribe((action) => this.store.dispatch(action));

    }

    deleteProduct(productId: any) {
        const headers = this.getHeader();
        return this.http
            .delete(`${this.API_BASE_URL}/api/admin/products/${productId}/delete`, {
                headers,
            })
            .pipe(
                map((data: any) => {
                    console.log('Deleted data', data);
                    return deleteProductSuccess({ payload: productId });
                }),
                catchError((error: any) => {
                    return of(
                        deleteProductFailure(
                            error.response && error.response.data.message
                                ? error.response.data.message
                                : error.message
                        )
                    );
                })
            )
            .subscribe((action) => this.store.dispatch(action));
    }

    createProduct(product: any) {
        const headers = this.getHeader();
        return this.http
            .post(`${this.API_BASE_URL}/api/admin/products/`, product, {
                headers,
            })
            .pipe(
                map((data: any) => {
                    console.log(' Created product :', data);
                    return createProductSuccess(data);
                }),
                catchError((error: any) => {
                    console.log(" error creating product", error)
                    return of(
                        createProductFailure(
                            error.response && error.response.data.message
                                ? error.response.data.message
                                : error.message
                        )
                    );
                })
            )
            .subscribe((action) => this.store.dispatch(action));
    }

    findRecentllyAddedProduct() {
        const headers = this.getHeader();
        return this.http
            .get(`${this.API_BASE_URL}/api/admin/products/recent`, { headers })
            .pipe(
                map((data: any) => {
                    console.log('recent product : ', data);
                    return recentllyAddedProductsSuccess({ payload: data });
                }),
                catchError((error: any) => {
                    return of(
                        recentllyAddedProductsFailure(
                            error.response && error.response.data.message
                                ? error.response.data.message
                                : error.message
                        )
                    );
                })
            )
            .subscribe((action) => this.store.dispatch(action));
    }

}