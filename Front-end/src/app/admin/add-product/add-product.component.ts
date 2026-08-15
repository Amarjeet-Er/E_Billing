// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-add-product',
//   templateUrl: './add-product.component.html',
//   styleUrls: ['./add-product.component.scss'],
// })
// export class AddProductComponent  implements OnInit {

//   constructor() { }

//   ngOnInit() {}

// }






import { Component, OnInit } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class AddProductComponent implements OnInit {

  model: any = {
    category: '',
    subCategory: '',
    productName: '',
    brand: '',
    unit: '',
    purchasePrice: '',
    sellingPrice: '',
    gst: '',
    hsn: '',
    openingStock: '',
    minStockAlert: '',
    image: ''
  };

  previewImage: any = null;

  categoryNames = [
    "Hardware", "Electrical", "Cement", "Paint", "Bricks",
    "Steel", "Tiles", "Pipes", "Plumbing", "Sanitary"
  ];

  subCategoryNames = [
    "Screws", "Bolts", "Nails", "Primer", "Sealant",
    "Rebar", "Floor Tile", "PVC", "Faucet", "Toilet"
  ];

  constructor(private modalCtrl: ModalController) { }

  ngOnInit() {}

  onClose() {
    this.modalCtrl.dismiss();
  }

  onImagePicked(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    this.model.image = file;

    const reader = new FileReader();
    reader.onload = () => this.previewImage = reader.result;
    reader.readAsDataURL(file);
  }

  submit(form: any) {
    if (!form.valid) return;

    console.log("✅ Product Saved:", this.model);

    this.modalCtrl.dismiss({ data: this.model });
  }
}
