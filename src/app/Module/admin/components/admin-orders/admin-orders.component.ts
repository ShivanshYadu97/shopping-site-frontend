import { Component } from '@angular/core';
import { select, Store } from '@ngrx/store';
import { AppState } from '../../../../Models/AppState';
import { OrderService } from '../../../../State/Order/order.service';

@Component({
  selector: 'app-admin-orders',
  templateUrl: './admin-orders.component.html',
  styleUrl: './admin-orders.component.scss'
})
export class AdminOrdersComponent {

  order:any;

  constructor(
    private store:Store<AppState>,
    private orderService:OrderService
  ){}

  ngOnInit(){

    this.orderService.getAllOrders();

    this.store.pipe(select((store)=>store.order)).subscribe((order)=>{
      this.order = order.orders;
      console.log("Orders here !!!!!!!");
    })

  }

}
