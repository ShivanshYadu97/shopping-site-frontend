import { Component, Input } from '@angular/core';
import { OrderService } from '../../../../State/Order/order.service';

@Component({
  selector: 'app-orders-table',
  templateUrl: './orders-table.component.html',
  styleUrl: './orders-table.component.scss'
})
export class OrdersTableComponent {

  @Input() order:any;

  displayedColumns: string[] = [
    'imageUrl',
    'title',
    'price',
    'id',
    'status',
    'update',
    'delete'
  ]

  constructor(
    private orderService:OrderService
  ){}

  ngOnInit(){

  }

  handleConfirmedOrder(orderId:Number){
    console.log("CONFIRMED ORDER");
    this.orderService.confirmedOrder(orderId);
  }

  handleShippedOrder(orderId:Number){
    console.log("SHIPPED ORDER");
    this.orderService.shipOrder(orderId);
  }

  handleDeliverOrder(orderId:Number){
    console.log("DELIVER ORDER");
    this.orderService.deliverOrder(orderId);
  }

  handleDeleteOrder(orderId:Number){
    console.log("DELETED ORDER");
    this.orderService.deleteOrder(orderId);
  }

}
