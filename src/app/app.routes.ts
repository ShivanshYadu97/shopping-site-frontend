import { Routes } from '@angular/router';
import { HomeComponent } from './Module/feature/components/home/home.component';
import { CartComponent } from './Module/feature/components/cart/cart.component';
import { CheckoutComponent } from './Module/feature/components/checkout/checkout.component';
import { OrderComponent } from './Module/feature/components/order/order.component';
import { OrderDetailsComponent } from './Module/feature/components/order-details/order-details.component';
import { PaymentComponent } from './Module/feature/components/payment/payment.component';
import { PaymentSuccessComponent } from './Module/feature/components/payment-success/payment-success.component';
import { ProductDetailsComponent } from './Module/feature/components/product-details/product-details.component';
import { ProductsComponent } from './Module/feature/components/products/products.component';
import { AdminRoutingModule } from './Module/admin/admin-routing.module';
import { adminGuard } from './Guard/admin.guard';

export const routes: Routes = [
    {path:"admin", canActivate:[adminGuard] ,loadChildren:()=>import("./Module/admin/admin-routing.module").then(m=>m.AdminRoutingModule)},
    {path:"", component:HomeComponent},
    // {path:"product",component:ProductsComponent}
    {path:"cart", component:CartComponent},
    {path:"product-details/:id", component:ProductDetailsComponent},
    {path:"checkout", component:CheckoutComponent},
    {path:"checkout/:payment/:id", component:PaymentComponent},
    {path: ':levelOne/:levelTwo/:levelThree', component:ProductsComponent},
    {path:"payment-success", component:PaymentSuccessComponent},
    {path:"account/orders", component:OrderComponent},
    {path:"order/:id", component:OrderDetailsComponent}
];

