import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ListCategoryComponent } from './list-category/list-category.component';
import { ListSubCategoryComponent } from './list-sub-category/list-sub-category.component';
import { ListProductComponent } from './list-product/list-product.component';
import { ListStockComponent } from './list-stock/list-stock.component';
import { ListPurchaseComponent } from './list-purchase/list-purchase.component';
import { SalesReportComponent } from './sales-report/sales-report.component';
import { ProfitLossReportComponent } from './profit-loss-report/profit-loss-report.component';
import { ListCustomerComponent } from './list-customer/list-customer.component';
import { ListEmployeeComponent } from './list-employee/list-employee.component';
import { ListExpenseComponent } from './list-expense/list-expense.component';

const routes: Routes = [
  {
    path: '', component: HomeComponent,
    children: [
      // { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'category', component: ListCategoryComponent },
      { path: 'sub-category', component: ListSubCategoryComponent },
      { path: 'product', component: ListProductComponent },
      { path: 'stock', component: ListStockComponent },
      { path: 'supplier', component: ListSubCategoryComponent },
      { path: 'purchase', component: ListPurchaseComponent },
      { path: 'sales-report', component: SalesReportComponent },
      { path: 'profit-loss-report', component: ProfitLossReportComponent },
      { path: 'customer', component: ListCustomerComponent },
      { path: 'employee', component: ListEmployeeComponent },
      { path: 'expense', component: ListExpenseComponent },
       { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: '**', redirectTo: 'dashboard' }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
