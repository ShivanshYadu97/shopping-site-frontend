import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ProductService } from '../../../../State/Product/product.service';

@Component({
  selector: 'app-create-product',
  templateUrl: './create-product.component.html',
  styleUrl: './create-product.component.scss'
})
export class CreateProductComponent {

  productForm:FormGroup;

  constructor(
    private formBuilder:FormBuilder,
    private productService:ProductService
  ){

    this.productForm = this.formBuilder.group({
      imageUrl: '',
      brand: '',
      title: '',
      color: '',
      quantity: '',
      price: null,
      discountedPrice: null,
      discountPercent: null,
      topLevelCategory: '',
      secondLevelCategory: '',
      thirdLevelCategory: '',
      description: '',
      size: '',
    });
  }

  onSubmit():void {
    if(this.productForm.valid){
      const formData = this.productForm.value;
      formData.size = [
        {
          size: formData.size,
          quantity: formData.quantity
        }
      ]                                         //cause here backend expecting the data in this format

      this.productService.createProduct(formData);
      console.log("Product Created!!!!!!!",formData);
      
    }
  }

}
