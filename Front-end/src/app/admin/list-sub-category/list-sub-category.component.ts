import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialogModule } from '@angular/material/dialog';

import { IonicModule, ModalController } from '@ionic/angular';
import { AddSubCategoryComponent } from '../add-sub-category/add-sub-category.component';

@Component({
  selector: 'app-list-sub-category',
  templateUrl: './list-sub-category.component.html',
  styleUrls: ['./list-sub-category.component.scss'],
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    MatTableModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogModule
  ]
})
export class ListSubCategoryComponent {


  displayedColumns = ['sn', 'name', 'subCat', 'status', 'description', 'action'];
// place these arrays on your class/component
categoryNames = [
  "Hardware", "Electrical", "Cement", "Paint", "Bricks",
  "Steel", "Tiles", "Pipes", "Plumbing", "Sanitary"
];

SubcategoryNames = [
  "Screws", "Bolts", "Nails", "Primer", "Sealant",
  "Rebar", "FloorTile", "PVC", "Faucet", "Toilet"
];

// generateItems: returns `minCount` category objects; each category has 1-3 subcategories with extra fields
generateItems(minCount: number) {
  if (minCount <= 0) return [];

  const randInt = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

  // build a shuffled repeating list of categories to reach minCount
  const baseCats = [...this.categoryNames];
  const catPool: string[] = [];
  while (catPool.length < minCount) {
    catPool.push(...baseCats.sort(() => Math.random() - 0.5));
  }
  catPool.length = minCount; // trim to exact count

  // helper to create 1-3 subcategories with extra data (unique-ish ids/skus)
  const makeSubCategories = (parentName: string) => {
    const subCount = randInt(1, 3);
    const pool = [...this.SubcategoryNames].sort(() => Math.random() - 0.5);
    return pool.slice(0, subCount).map((s, i) => ({
      id: `sub-${parentName.slice(0,3).toUpperCase()}-${Date.now().toString().slice(-5)}-${i}`,
      name: s,
      subCat: parentName, // points to parent category (you can change if you want sub -> its own name)
      sku: `${s.slice(0,3).toUpperCase()}-${randInt(100, 999)}`,
      price: +((Math.random() * 1000) + 10).toFixed(2),
      stock: randInt(0, 200),
      description: `Auto description for ${s}`,
      status: Math.random() > 0.5 ? "Active" : "Inactive"
    }));
  };

  // build final list
  return catPool.map((catName, idx) => ({
    id: `cat-${idx + 1}`,
    name: catName,
    description: `Auto description for ${catName}`,
    status: Math.random() > 0.5 ? "Active" : "Inactive",
    subCategories: makeSubCategories(catName)
  }));
}

  items = this.generateItems(90);


  dataSource = new MatTableDataSource(this.items);

  @ViewChild(MatSort) sort!: MatSort;

  pageSize = 10;
  page = 1;

  constructor(
    private router: Router,
    private modalCtrl: ModalController
  ) { 
    console.log(this.items)
  }

  onBack() {
    this.router.navigate(['/admin/dashboard'])
  }
  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.sort.sortChange.subscribe(sort => {
      this.applySort(sort.active, sort.direction);
      this.page = 1;
    });
  }

  get offset() {
    return (this.page - 1) * this.pageSize;
  }

  get filteredData() {
    return this.dataSource.filteredData;
  }

  get paginatedData() {
    return this.filteredData.slice(this.offset, this.offset + this.pageSize);
  }

  refreshPagination() {
    this.page = 1;
  }

  nextPage() {
    if (this.offset + this.pageSize < this.filteredData.length) this.page++;
  }

  prevPage() {
    if (this.page > 1) this.page--;
  }

  applySort(column: string, direction: string) {
    if (!direction) return;

    this.items.sort((a: any, b: any) => {
      const A = (a[column] || '').toLowerCase();
      const B = (b[column] || '').toLowerCase();
      return A < B ? (direction === 'asc' ? -1 : 1) :
        A > B ? (direction === 'asc' ? 1 : -1) : 0;
    });

    this.dataSource.data = [...this.items];
  }

  applyFilter(event: any) {
    this.dataSource.filter = event.target.value.trim().toLowerCase();
    this.page = 1;
  }

  async onAdd() {
    const modal = await this.modalCtrl.create({
      component: AddSubCategoryComponent,
      cssClass: 'open-modal',
      backdropDismiss: false
    });

    await modal.present();

    const { data } = await modal.onWillDismiss();

    if (data) {
      this.items.push(data);
      this.dataSource.data = [...this.items];
    }
  }



  onEdit(item: any) {
    this.router.navigate(['/admin/category/edit', item.name]);
  }

  onDelete(item: any) {
    this.items = this.items.filter(i => i !== item);
    this.dataSource.data = this.items;
  }
}
