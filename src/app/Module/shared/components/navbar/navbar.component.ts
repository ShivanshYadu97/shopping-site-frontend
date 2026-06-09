import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import {MatDialog} from '@angular/material/dialog';
import { AuthComponent } from '../../../auth/auth.component';
import { select, Store } from '@ngrx/store';
import { AppState } from '../../../../Models/AppState';
import { UserService } from '../../../../State/User/user.service';
import { CartService } from '../../../../State/Cart/cart.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {

  isNavbarContentOpen: any;
  currentSection: any;
  userProfile:any;

  constructor(
    private router:Router,
    private dialog:MatDialog,
    private userService:UserService,
    private store:Store<AppState>,
    private cartService:CartService
  ){}


  openNavbarContent(section: any) {
    this.isNavbarContentOpen = true;
    this.currentSection = section;
  }

  closeNavbarContent() {
    this.isNavbarContentOpen = false;
  }

  navigateTo(path: any) {
    this.router.navigate([path]);
  }



  @HostListener('document:click', ['$event'])
  onDocumentClick(event:MouseEvent) {

    const modalContainer = document.querySelector(".modal-container");
    const openButtons = document.querySelectorAll(".open-button");

    let clickInsideButton = false;

    openButtons.forEach((button: Element) => {
      if (button.contains(event.target as Node)) {
        clickInsideButton = true;
      }
    })

    if (modalContainer && this.isNavbarContentOpen && !clickInsideButton) {
        this.closeNavbarContent();
    }

  }


  handleOpenLoginModel=()=>{
    this.dialog.open(AuthComponent,{
      width:"400px",
      disableClose:false
    });
  }

  handleLogout=()=>{
    this.userService.logout()
  }


   ngOnInit(){
    if(localStorage.getItem("jwt")){
      this.userService.getUserProfile();
      this.cartService.getCart();
    }

    this.store.pipe(select((store)=>store.user)).subscribe(
      (user)=>{
        this.userProfile = user.userProfile;
        if(user.userProfile){
          this.dialog.closeAll();
        }
        console.log("user",user);
    }
  )
  }

}
