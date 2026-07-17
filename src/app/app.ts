import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { Product } from './product/product';
import { Customers } from './customers/customers';
import { Contact } from "./contact/contact";
import { About } from "./about/about";
import { Home } from "./home/home";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, RouterLink, Product, Customers, Contact, About, Home, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = ('WELCOME TO ANGULARSW4');

  // //Declare Variable Using TypeScript (Student)
  // studentid: number = 29;
  // studentname: string = "Sorn Vathep";
  // subject: string = "Web DevelopMent-III";
  // dob: Date = new Date("2026-04-16");

  // // Product
  // productID: number = 1;
  // productName: string  = "Laptop";
  // quantity: number = 2;
  // price: number = 800;
  // amount:number  = this.quantity * this.price;
  // description: string ="High Perfoemane Laptop";
  // createDate: Date =  new Date ("2026-04-01");
  // categary: String = "Water";
}


