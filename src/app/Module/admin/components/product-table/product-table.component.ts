import { Component, Input } from '@angular/core';
import {MatTableModule} from '@angular/material/table';
import { ProductService } from '../../../../State/Product/product.service';

@Component({
  selector: 'app-product-table',
  templateUrl: './product-table.component.html',
  styleUrl: './product-table.component.scss'
})
export class ProductTableComponent {

  @Input() dataSource:any;

  @Input() isDashboard:any;

  displayedColumns: string[] = [
    'imageUrl',
    'title',
    'category',
    'discountedPrice',
    'quantity',
    'delete',
  ];

  constructor(
    private productService:ProductService
  ){}


  handleDeleteProduct(productId:number){
    console.log("Deleted the product !!!!!!!!!");
    this.productService.deleteProduct(productId);
  }

}
