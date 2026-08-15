import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { AddCategoryComponent } from '../add-category/add-category.component';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-profit-loss-report',
  templateUrl: './profit-loss-report.component.html',
  styleUrls: ['./profit-loss-report.component.scss'],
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
export class ProfitLossReportComponent  {

  displayedColumns = ['sn', 'name', 'status', 'description', 'action'];

  categoryNames = [
    "Hardware", "Electrical", "Cement", "Paint", "Bricks",
    "Steel", "Tiles", "Pipes", "Plumbing", "Sanitary"
  ];

  generateItems(minCount: number) {
    const list: any[] = [];
    while (list.length < minCount) {
      const shuffled = [...this.categoryNames]
        .sort(() => Math.random() - 0.5)
        .map(n => ({
          name: n,
          description: "Auto description for " + n,
          status: Math.random() > 0.5 ? "Active" : "Inactive"
        }));

      list.push(...shuffled);
    }
    return list.slice(0, minCount);
  }
  items = this.generateItems(90);


  dataSource = new MatTableDataSource(this.items);

  @ViewChild(MatSort) sort!: MatSort;

  pageSize = 10;
  page = 1;

  constructor(private router: Router,
    private _dialog: MatDialog
  ) { }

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

  onAdd() {
    const dialogRef = this._dialog.open(AddCategoryComponent, {
      width: '450px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.items.push(result);
        this.dataSource.data = [...this.items];
      }
    });
  }


  onEdit(item: any) {
    this.router.navigate(['/admin/category/edit', item.name]);
  }

  onDelete(item: any) {
    this.items = this.items.filter(i => i !== item);
    this.dataSource.data = this.items;
  }
}

