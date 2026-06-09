import { Component, Input } from '@angular/core';
import { NgForOf } from '@angular/common';
import { navigation } from './nav-content';
import { MatButton } from "@angular/material/button";
import { Router } from '@angular/router';

@Component({
  selector: 'app-nav-content',
  templateUrl: './nav-content.component.html',
  styleUrl: './nav-content.component.scss'
})
export class NavContentComponent {

  category:any;
  @Input() selectedSection:any;


  ngOnInit(){
    this.category = navigation;

    console.log("Selected Section", this.selectedSection);
    
  }

  constructor(private router:Router){}

  handleNavigate=(path:any)=>{
    this.router.navigate([path])
  }

}
