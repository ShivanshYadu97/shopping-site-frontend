import { Component } from '@angular/core';
import { UserService } from '../../../../State/User/user.service';
import { AppState } from '../../../../Models/AppState';
import { select, Store } from '@ngrx/store';

@Component({
  selector: 'app-customers',
  templateUrl: './customers.component.html',
  styleUrl: './customers.component.scss'
})
export class CustomersComponent {
  customers: any;

  constructor(
    private userService: UserService,
    private store: Store<AppState>
  ) { }

  ngOnInit() {

    this.userService.getAllCustomers();

    this.store.pipe(select(store => store.user)).subscribe((user) => {
      this.customers = user.customers;
      console.log("Customers here !!!!");
    })

  }
}
