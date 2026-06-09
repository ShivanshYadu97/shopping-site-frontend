import { Component } from '@angular/core';
import { menJeans } from '../../../../../Data/Men/men_jeans';
import { gounsPage11 } from '../../../../../Data/Gouns/gouns';
import { lengha_page1 } from '../../../../../Data/Women/lehenga';
import { mens_kurta } from '../../../../../Data/Men/men_kurta';
import { mensShoesPage1 } from '../../../../../Data/shoes';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  menJeans:any;
  womenGouns:any;
  lehengaCholi:any;
  mensKurta:any;
  mensShoes:any;

  ngOnInit(){
    this.menJeans = menJeans.slice(0,5);
    this.womenGouns = gounsPage11.slice(0,5);
    this.lehengaCholi = lengha_page1.slice(0,5);
    this.mensKurta = mens_kurta.slice(0,5);
    this.mensShoes = mensShoesPage1.slice(0,5);
  }

}
