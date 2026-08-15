import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Router } from '@angular/router';
import { IonicModule, ModalController } from '@ionic/angular';
import { UiService } from 'src/app/services/ui-service';

@Component({
  selector: 'app-add-sub-category',
  templateUrl: './add-sub-category.component.html',
  styleUrls: ['./add-sub-category.component.scss'],
    imports: [CommonModule, FormsModule, IonicModule, MatFormFieldModule,]
})
export class AddSubCategoryComponent  implements OnInit {
 popStateHandler!: () => void;

  model = {
    name: '',
    description: '',
    status: 'Active'
  };

  

  categoryNames = [
    "Hardware", "Electrical", "Cement", "Paint", "Bricks",
    "Steel", "Tiles", "Pipes", "Plumbing", "Sanitary"
  ];
  

  constructor(
    private router: Router,
    private modalCtrl: ModalController,
    private _ui: UiService
  ) { }

  ngOnInit() {
    history.pushState(null, '');
    this.popStateHandler = () => this.onClose();
    window.addEventListener('popstate', this.popStateHandler);
    document.addEventListener('backbutton', () => this.onClose());
  }

  onClose() {
    this.modalCtrl.dismiss({ closed: true });
  }

  submit(form: any) {
    if (!form.valid) return;
    console.log("Saved:", this.model);
    this.router.navigate(['/admin/category']);
  }
}