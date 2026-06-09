import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from '../../../../State/Order/order.service';
import { select, Store } from '@ngrx/store';
import { AppState } from '../../../../Models/AppState';

// @Component({
//   selector: 'app-order-details',
//   templateUrl: './order-details.component.html',
//   styleUrl: './order-details.component.scss'
// })
// export class OrderDetailsComponent {

//   // order=[1,1,1,1];

//   // steps=[
//   //   {id:0,title:"PLACED",isCompleted:false},
//   //   {id:1,title:"CONFIRMED",isCompleted:false},
//   //   {id:2,title:"SHIPPED",isCompleted:false},
//   //   {id:3,title:"DELIVERED",isCompleted:false}
//   // ];

//   order:any;
//   activeStep = 1;

//   steps = [
//     { id: 0, title: "PLACED", isCompleted: false },
//     { id: 1, title: "CONFIRMED", isCompleted: false },
//     { id: 2, title: "SHIPPED", isCompleted: false },
//     { id: 3, title: "DELIVERED", isCompleted: false }
//   ]

//   constructor(
//     private activatedRoute:ActivatedRoute,
//     private orderService:OrderService,
//     private store:Store<AppState>
//   ){}

// }


@Component({
  selector: 'app-order-details',
  templateUrl: './order-details.component.html',
  styleUrl: './order-details.component.scss'
})
export class OrderDetailsComponent {

  order: any;       //it has array of status till it has proceeded
  activeStep = 1;   // it has current status

  steps = [
    { id: 0, title: "PLACED", isCompleted: false },
    { id: 1, title: "CONFIRMED", isCompleted: false },
    { id: 2, title: "SHIPPED", isCompleted: false },
    { id: 3, title: "DELIVERED", isCompleted: false }
  ];

  constructor(
    private activatedRoute: ActivatedRoute,
    private orderService: OrderService,
    private store: Store<AppState>
  ) {}

  ngOnInit() {
    this.activatedRoute.paramMap.subscribe((params) => {
      const orderId = params.get("id");

      if (orderId) {
        this.orderService.getOrderById(orderId);
      }
    });

    this.store.pipe(select((store: AppState) => store.order)).subscribe((orderState) => {
      this.order = orderState.order;
      console.log("Order details:", this.order);

      if (this.order?.orderStatus) {
        this.updateSteps(this.order.orderStatus);
      }
    });
  }

  updateSteps(orderStatus: string) {
    if (orderStatus === "PLACED") {
      this.activeStep = 1;
    } else if (orderStatus === "CONFIRMED") {
      this.activeStep = 2;
    } else if (orderStatus === "SHIPPED") {
      this.activeStep = 3;
    } else if (orderStatus === "DELIVERED") {
      this.activeStep = 4;
    }

    this.steps = [
      { id: 0, title: "PLACED", isCompleted: this.activeStep >= 1 },
      { id: 1, title: "CONFIRMED", isCompleted: this.activeStep >= 2 },
      { id: 2, title: "SHIPPED", isCompleted: this.activeStep >= 3 },
      { id: 3, title: "DELIVERED", isCompleted: this.activeStep >= 4 }
    ];
  }

}