import { Component, Input } from '@angular/core';
import { UserService } from '../../../../State/User/user.service';
import { select, Store } from '@ngrx/store';
import { AppState } from '../../../../Models/AppState';

@Component({
  selector: 'app-customer-table',
  templateUrl: './customer-table.component.html',
  styleUrl: './customer-table.component.scss'
})
export class CustomerTableComponent {

  @Input() customers:any;

  displayedColumns : string[] = [
    'id',
    'imageUrl',
    'firstName',
    'lastName',
    'email'
  ]

}
