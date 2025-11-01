import { Routes } from '@angular/router';
import { LoginPageComponent } from "./components/login-page/login-page.component";
import { DashboardComponent } from "./components/dashboard/dashboard.component";
import { CustomersComponent } from "./components/customers/customers.component";
import { ProductsComponent } from "./components/products/products.component";
import { OrdersComponent } from "./components/orders/orders.component";
import { SignupComponent } from "./components/signup/signup.component";
import { authGuard } from "./guards/auth.guard"; // Ensure the guard is correctly imported

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginPageComponent, canActivate: [authGuard] }, // AuthGuard added for login
  { path: 'signup', component: SignupComponent, canActivate: [authGuard] },  // AuthGuard added for signup
  { path: 'dashboard', component: DashboardComponent }, // AuthGuard for dashboard
  { path: 'customers', component: CustomersComponent}, // AuthGuard for customers
  { path: 'products', component: ProductsComponent}, // AuthGuard for products
  { path: 'orders', component: OrdersComponent }, // AuthGuard for orders
];
