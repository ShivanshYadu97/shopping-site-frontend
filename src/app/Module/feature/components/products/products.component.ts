import { Component } from '@angular/core';
import { FeatureModule } from "../../feature.module";
import { filters, singleFilter } from './FilterData';
import { mensPantsPage1 } from '../../../../../Data/pants/men_page1';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../../State/Product/product.service';
import { select, Store } from '@ngrx/store';
import { AppState } from '../../../../Models/AppState';
import { PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent {

  filterData: any;
  singleFilter: any;
  manPants: any;
  products: any;

  levelThree: any

  totalProducts = 0;

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private productService: ProductService,
    private store: Store<AppState>
  ) { }

  ngOnInit() {
    this.filterData = filters;
    this.singleFilter = singleFilter;
    this.manPants = mensPantsPage1;

    this.activatedRoute.paramMap.subscribe(     //whenever the params will get change than it will call
      (params) => {
        this.levelThree = params.get("levelThree")
        console.log("Taking params from frontend", params);
        var reqData = {
          category: params.get("levelThree"),
          colors: [],
          sizes: [],
          minPrice: 0,
          maxPrice: 10000,
          minDiscount: 0,
          pageNumber: 0,
          pageSize: 10,
          stock: null
        };
        console.log("Req data : ", reqData);

        this.productService.findProductsByCategory(reqData);
      }
    );

    this.activatedRoute.queryParams.subscribe(
      (params) => {
        const color = params["color"]
        const size = params['size']
        const price = params["price"]
        const discount = params['disccout']
        const stock = params["stock"]
        const sort = params['sort']
        const pageNumber = params["pageNumber"]
        const minPrice = price?.split("-")[0]
        const maxPrice = price?.split("-")[1]

        var reqData = {
          category: this.levelThree,
          colors: color ? [color].join(",") : [],
          sizes: size,
          minPrice: minPrice ? minPrice : 0,
          maxPrice: maxPrice ? maxPrice : 1000000,
          minDiscount: discount ? discount : 0,
          // pageNumber: pageNumber?pageNumber:0,
          pageNumber: pageNumber ? Number(pageNumber) - 1 : 0,
          pageSize: 10,
          stock: null,
          sort: sort ? sort : "price_low"
        };

        this.productService.findProductsByCategory(reqData);

      }
    )

    //yahan par backend ka data recieve hua , aur products frontend mai bheja gaya to extract the data for frontend
    this.store.pipe(select((store: AppState) => store.product)).subscribe((product) => {
      this.products = product?.products?.content
      this.totalProducts = product?.products?.totalElements;
    }
    )

  }

  handleMultipleSelectFilter(value: string, sectionId: string) {
    const queryParams = { ...this.activatedRoute.snapshot.queryParams };

    const filterValues = queryParams[sectionId]
      ? queryParams[sectionId].split(",")
      : [];


    const valueIndex = filterValues.indexOf(value);

    if (valueIndex !== -1) {
      filterValues.splice(valueIndex, 1);
    }
    else {
      filterValues.push(value);
    }

    if (filterValues.length > 0) {
      queryParams[sectionId] = filterValues.join(",");
    }
    else {
      delete queryParams[sectionId];
    }

    this.router.navigate([], { queryParams });

  }

  handleSingleSelectFilter(value: string, sectionId: string) {
    const queryParams = { ...this.activatedRoute.snapshot.queryParams };

    queryParams[sectionId] = value;

    this.router.navigate([], { queryParams });
  }

  handlePageChange(event: PageEvent): void {
    const newPageIndex = event.pageIndex + 1;
    this.handleSingleSelectFilter(newPageIndex.toString(), 'pageNumber');
  }


}
