import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../service/product';

@Component({
  selector: 'app-list-products',
  imports: [FormsModule,CommonModule],
  standalone:true,
  templateUrl: './list-products.html',
  styleUrl: './list-products.css',
})
export class ListProducts {
    products:any[]=[];
    constructor(private service:ProductService){}

    ngOnInit(){
      this.loadProducts();
    };  

    loadProducts(){
      this.service.getProduct().subscribe((res:any)=>{
        this.products=res.products;
      });
    };


    //FunctionPage
    currentPage =1;
    sizePage =6;
    get totalPages():number{
      return Math.ceil(this.products.length / this.sizePage);
  
    }
    get paginatedProducts(){
      const start = (this.currentPage -1) * this.sizePage ;
      return this.products.slice(start, start + this.sizePage);
    }
    nextPage(){
      if (this.currentPage < this.totalPages)
        this.currentPage++;
    }

    previousPages(){
       if(this.currentPage > 1)
      this.currentPage--;
    }

    firstPage(){
      this.currentPage = 1;
    }

    lastPage(){
      this.currentPage = this.totalPages;
    }

};
