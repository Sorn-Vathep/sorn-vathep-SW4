import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import {RouterModule} from "@angular/router";
import { Product } from './product/product';
import { ListProducts } from './list-products/list-products';

export const routes: Routes = [
    {path:'', component: Home },
    {path:'about' , component: About},
    {path:'contact', component: Contact},
    {path:'product',component: ListProducts}
];

export default RouterModule.forRoot(routes);
