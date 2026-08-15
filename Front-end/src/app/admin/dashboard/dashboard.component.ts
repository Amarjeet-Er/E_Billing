import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';

interface DashboardItem {
  name: string;
  count: number;
  icon: string;
  bg: string;
  url: string;
}

interface QuickAction {
  name: string;
  icon: string;
  url: string;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  imports:[IonicModule, CommonModule]
})
export class DashboardComponent {

  constructor(private router: Router) {}

  items: DashboardItem[] = [
    { name: "Category", count: 1540, icon: "grid-outline", bg: "#1565c022", url: "category" },
    { name: "Sub Category", count: 300, icon: "apps-outline", bg: "#6c63ff22", url: "sub-category" },
    { name: "Product", count: 1100, icon: "pricetag-outline", bg: "#00acc122", url: "product" },
    { name: "Stock", count: 101, icon: "cube-outline", bg: "#3949ab22", url: "stock" },
    { name: "Supplier", count: 104, icon: "people-outline", bg: "#0097a722", url: "supplier" },
    { name: "Purchase", count: 150, icon: "cart-outline", bg: "#ff8f0022", url: "purchase" },
    { name: "Sales Report", count: 80, icon: "stats-chart-outline", bg: "#6c63ff22", url: "sales-report" },
    { name: "Profit & Loss", count: 810, icon: "trending-up-outline", bg: "#c6282822", url: "profit-loss-report" },
    { name: "Customer", count: 109, icon: "person-circle-outline", bg: "#26a69a22", url: "customer" },
    { name: "Employee", count: 1210, icon: "id-card-outline", bg: "#8e24aa22", url: "employee" },
    { name: "Expense", count: 90, icon: "wallet-outline", bg: "#fb8c0022", url: "expense" },
  ];

  actions: QuickAction[] = [
    { name: "Add Product", icon: "add-circle-outline", url: "product/add" },
    { name: "Add Purchase", icon: "cart-outline", url: "purchase/add" },
    { name: "New Expense", icon: "cash-outline", url: "expense/add" },
    { name: "Update Stock", icon: "cube-outline", url: "stock/update" },
  ];

  onRoute(url: string) {
    this.router.navigate(['/admin', url]);
  }
}
