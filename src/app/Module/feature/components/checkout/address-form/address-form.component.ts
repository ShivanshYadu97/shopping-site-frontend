import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { OrderService } from '../../../../../State/Order/order.service';
import { AppState } from '../../../../../Models/AppState';
import { select, Store } from '@ngrx/store';

@Component({
  selector: 'app-address-form',
  templateUrl: './address-form.component.html',
  styleUrl: './address-form.component.scss'
})
export class AddressFormComponent {

  // addresses=[1,1,1];
  addresses: any[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private orderService: OrderService,
    private store: Store<AppState>
  ) { }

  ngOnInit() {
    this.store.pipe(select((store: AppState) => store.user)).subscribe((user) => {
      this.addresses = user.userProfile?.address || [];
      console.log("Saved addresses:", this.addresses);
    });
  }


  myForm: FormGroup = this.formBuilder.group({
    firstName: ["", Validators.required],
    lastName: ["", Validators.required],
    streetAddress: ["", Validators.required],
    city: ["", Validators.required],
    state: ["", Validators.required],
    zipCode: ["", Validators.required],
    mobile: ["", Validators.required]
  })


  handleCreateOrder(item: any) {
    console.log("Address : ", item);
    this.orderService.createOrder(item);
  }

  handleSubmit = () => {
    const formValue = this.myForm.value;

    this.orderService.createOrder(formValue);

    console.log("Form Data : ", formValue);
  }

}
