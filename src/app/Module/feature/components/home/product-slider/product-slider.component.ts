import { Component, Input } from '@angular/core';
import { NgForOf } from '@angular/common';
import { HomeProductCardComponent } from "../home-product-card/home-product-card.component";

@Component({
  selector: 'app-product-slider',
  templateUrl: './product-slider.component.html',
  styleUrl: './product-slider.component.scss'
})
export class ProductSliderComponent {

  @Input() title:any;
  @Input() products:any;
}
