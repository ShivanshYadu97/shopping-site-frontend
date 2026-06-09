import { Component } from '@angular/core';
import { select, Store } from '@ngrx/store';
import { AppState } from '../../../../Models/AppState';
import { ProductService } from '../../../../State/Product/product.service';
import { UserService } from '../../../../State/User/user.service';
import { OrderService } from '../../../../State/Order/order.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

  recentProducts:any;

  customers:any;

  recentOrders:any;

  constructor(
    private store:Store<AppState>,
    private productService:ProductService,
    private userService:UserService,
    private orderService:OrderService
  ){}

  ngOnInit(){

    this.productService.findRecentllyAddedProduct();
    this.userService.getAllCustomers();
    this.orderService.getAllOrders();


    this.store.pipe(select(store=>store)).subscribe((store)=>{
      this.recentProducts = store.product.recent;
      this.customers = store.user.customers.slice(0,10);
      this.recentOrders = store.order.orders.slice(0,10);
      console.log("dashboard frontend called!!!!");
      console.log("Recently added products : ", this.recentProducts);
      console.log("Recently added customers : ", this.customers);
      console.log("Recently added orders : ", this.recentOrders);
    })

  }

}
