import { Component } from '@angular/core';
import { mensPantsPage1 } from '../../../../../Data/pants/men_page1';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../../State/Product/product.service';
import { select, Store } from '@ngrx/store';
import { AppState } from '../../../../Models/AppState';
import { CartService } from '../../../../State/Cart/cart.service';
import { ReviewService } from '../../../../State/Review/review.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent {

  selectedSize: any;

  // reviews = [1, 1, 1];

  relatedProducts: any;

  product: any;

  productId: any;

  productReviews: any[] = [];

  reviewText = '';

  userProfile: any;
  hasReviewd = false;

  constructor(
    private router: Router,
    private productService: ProductService,
    private activatedRoute: ActivatedRoute,
    private store: Store<AppState>,
    private cartService: CartService,
    private reviewService: ReviewService
  ) { }

  ngOnInit() {
    this.relatedProducts = mensPantsPage1;
    const id = this.activatedRoute.snapshot.paramMap.get("id");

    this.productService.findProductsById(id);

    this.productId = id

    this.reviewService.findReviewByProductId(id);

    this.store.pipe(select((store: AppState) => store.product)).subscribe((product) => {
      this.product = product?.product;
    })

    this.store.pipe(select((store: AppState) => store.review)).subscribe((review) => {
      this.productReviews = review?.reviews || [];
      console.log("Product reviews : ", this.productReviews);
      this.checkAlreadyReviewd();
    })


    this.store.pipe(select((store: AppState) => store.user)).subscribe((user) => {
      this.userProfile = user.userProfile;
      console.log("Current user:", this.userProfile);
      this.checkAlreadyReviewd();
    })

  }

  handleAddToCart() {
    console.log("Selected Size:", this.selectedSize);

    const data = { size: this.selectedSize, productId: this.productId }

    this.cartService.addItemToCart(data);
    this.cartService.getCart();

    this.router.navigate(['cart']);
  }


  checkAlreadyReviewd() {
    if (!this.userProfile || !this.productReviews.length) {     //User login nahi hai ya profile abhi load nahi hui || Reviews hi nahi hain.
      this.hasReviewd = false;
      return;
    }

    this.hasReviewd = this.productReviews.some(               //some - at least one cndtn shud match , kya review array ke user id se current user id ek bhi match hota hai?
      (item: any) => item?.user?.id === this.userProfile.id
    );

  }


  handleCreateReview() {

    if (!this.reviewText.trim()) {
      console.log("Review is empty!!!!!");
      return;
    }

    const data = {
      productId: Number(this.productId),
      review: this.reviewText
    };

    this.reviewService.createReview(data);
    this.reviewText = '';
    this.hasReviewd = true;
    console.log("Created Review!!!!", data);
  }

}
