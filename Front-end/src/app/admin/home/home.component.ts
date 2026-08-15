import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule, MenuController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  imports:[IonicModule, CommonModule]
})
export class HomeComponent  {
 isOpen: any = {
    category: false,
    inventory: false,
    reports: false
  };

  constructor(
    private router: Router,
    private menuCtrl: MenuController
  ) {}

  goto(url: string) {
    this.router.navigate([url]);
    this.menuCtrl.close();
  }

  toggle(menu: string) {
    this.isOpen[menu] = !this.isOpen[menu];
  }
  
}
