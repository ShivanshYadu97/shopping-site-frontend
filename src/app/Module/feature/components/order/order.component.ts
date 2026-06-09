import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from '../../../../State/Order/order.service';
import { select, Store } from '@ngrx/store';
import { AppState } from '../../../../Models/AppState';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrl: './order.component.scss'
})
export class OrderComponent {

  orders:any[] = [];

  orderFilter = [
    { value: "on_the_way", label: "On The Way" },
    { value: "delivered", label: "Delivered" },
    { value: "cancelled", label: "Cancelled" },
    { value: "returned", label: "Returned" }
  ]

  constructor(
    private router:Router,
    private orderService:OrderService,
    private store:Store<AppState>
  ){}

  ngOnInit(){

    this.orderService.getOrderHistory();

    this.store.pipe(select((store:AppState) => store.order)).subscribe((order)=>{
      this.orders = order.orders || [],
      console.log("Order History!!!!",this.orders);
    })

  }

  navigateToOrderDetails=(id:Number)=>{
    this.router.navigate([`/order/${id}`])
  }

}
