import { Component, Input } from '@angular/core';
import { CartService } from '../../../../State/Cart/cart.service';

@Component({
  selector: 'app-cart-item',
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.scss'
})
export class CartItemComponent {

  @Input() cartItem:any;
  @Input() showButton:any;

  constructor(
    private cartService:CartService
  ){}

  updateCartItem(num:Number){
    console.log("num : ", num);
    console.log("Cart Item!!!!!!",this.cartItem.id);
    
    this.cartService.updateCartItem({
      cartItemId:this.cartItem.id,
      data:{quantity:num + this.cartItem.quantity}
    })

  }

  removeCartItem(){
    console.log("Remove Cart Item");
    this.cartService.removeCartItem(this.cartItem.id);
  }

}
