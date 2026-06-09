import { Component } from '@angular/core';
import { select, Store } from '@ngrx/store';
import { AppState } from '../../../../Models/AppState';
import { ProductService } from '../../../../State/Product/product.service';
import { Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-admin-products',
  templateUrl: './admin-products.component.html',
  styleUrl: './admin-products.component.scss'
})
export class AdminProductsComponent {

  private routeQueryParamsSubscription: Subscription | undefined;
  products: any;
  content: any;

  constructor(
    private store: Store<AppState>,
    private productService: ProductService,
    private activatedRoute:ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.store.pipe(select(store => store.product)).subscribe((products) => {
      this.products = products;
      this.content = products?.content;
      console.log("All Products :", products.content);

    })

    const reqData = {
      category: '',
      colors: [],
      sizes: [],
      minPrice: 0,
      maxPrice: 10000,
      minDiscount: 0,
      pageNumber: 0,
      pageSize: 10,
      stock: null
    };

    this.productService.findProductsByCategory(reqData);

    this.routeQueryParamsSubscription=this.activatedRoute.queryParams.subscribe((params)=>{
      const data = {
        category: '',
        colors: [],
        sizes: [],
        minPrice: 0,
        maxPrice: 100000,
        minDiscount: 0,
        sort: 'price_low',
        pageNumber: params["pageNumber"] || 0,
        pageSize: 10,
        stock: 'in_stock',
      };
      this.productService.findProductsByCategory(data);
    })

  }

}
