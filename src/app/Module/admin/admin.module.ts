import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AdminComponent } from './components/admin.component';
import { AdminProductsComponent } from './components/admin-products/admin-products.component';
import { CreateProductComponent } from './components/create-product/create-product.component';
import { CustomersComponent } from './components/customers/customers.component';
import { OrdersTableComponent } from './components/orders-table/orders-table.component';
import { ProductTableComponent } from './components/product-table/product-table.component';

import { AdminRoutingModule } from './admin-routing.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatDividerModule } from '@angular/material/divider';
import { AdminOrdersComponent } from './components/admin-orders/admin-orders.component';
import { MatMenuModule } from "@angular/material/menu";
import { CustomerTableComponent } from './components/customer-table/customer-table.component';
import { RouterModule } from '@angular/router';


@NgModule({
  declarations: [
    AdminComponent,
    DashboardComponent,
    AdminProductsComponent,
    CreateProductComponent,
    CustomersComponent,
    OrdersTableComponent,
    ProductTableComponent,
    AdminOrdersComponent,
    CustomerTableComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    MatTableModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatOptionModule,
    MatDividerModule,
    MatMenuModule,
    RouterModule
]
})
export class AdminModule { }