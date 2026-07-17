import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  searchText: string = "";
  selectedCategory: string = "";
  isEditing: boolean = false;
  selectedProduct: any = null;
  showDeleteModal=false;
  showEditModal=false;
  seletedId:number=0;
  editData:any={};

  product = [
    { productid: 1,  productname: "Coca",     price: 1.5,  qty: 300,  description: "List Product Coca",     created_date: new Date(),              categoryname: "Soft Drink", images: "https://www.coca-cola.com/content/dam/onexp/kh/en/brands/coca-cola/coca-cola-original-taste.png", get amount(): number { return this.qty * this.price; } },
    { productid: 2,  productname: "ABC",      price: 1.25, qty: 300,  description: "List Product ABC",      created_date: new Date(),              categoryname: "Beer",       images: "https://media.nedigital.sg/fairprice/fpol/media/images/product/XL/63446_XL1_20230113.jpg",        get amount(): number { return this.qty * this.price; } },
    { productid: 3,  productname: "Fanta",    price: 1,    qty: 300,  description: "List Product Fanta",    created_date: new Date(),              categoryname: "Soft Drink", images: "https://www.coca-cola.com/content/dam/onexp/kh/en/brands/fanta/kh-en-fanta-grape.png",            get amount(): number { return this.qty * this.price; } },
    { productid: 4,  productname: "Hanuman",  price: 1,    qty: 300,  description: "List Product Hanuman",  created_date: new Date(),              categoryname: "Beer",       images: "https://www.monde-selection.com/wp-content/uploads/2024/05/1042983.png",                          get amount(): number { return this.qty * this.price; } },
    { productid: 5,  productname: "Cambodia", price: 0.5,  qty: 300,  description: "List Product Cambodia", created_date: new Date(),              categoryname: "Beer",       images: "https://www.monde-selection.com/wp-content/uploads/2024/05/1041868.png",                          get amount(): number { return this.qty * this.price; } },
    { productid: 6,  productname: "Kulen",    price: 1,    qty: 300,  description: "List Product Kulen",    created_date: new Date(),              categoryname: "Water",      images: "https://niront.com/cdn/shop/files/eau-kulen-water-15l-4575916.jpg?v=1751784908",                 get amount(): number { return this.qty * this.price; } },
    { productid: 7,  productname: "Coca",     price: 1.25, qty: 400,  description: "List Product Coca",     created_date: new Date("2026-04-26"),  categoryname: "Soft Drink", images: "https://www.coca-cola.com/content/dam/onexp/kh/en/brands/coca-cola/coca-cola-original-taste.png", get amount(): number { return this.qty * this.price; } },
    { productid: 8,  productname: "Vital",    price: 1,    qty: 600,  description: "List Product Vital",    created_date: new Date(),              categoryname: "Water",      images: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/product/phpfw8pbp-1644314723.png",        get amount(): number { return this.qty * this.price; } },
    { productid: 9,  productname: "Sting",    price: 1.25, qty: 500,  description: "List Product Sting",    created_date: new Date(),              categoryname: "Soft Drink", images: "https://snapcart.pk/cdn/shop/files/Sting-Cola.jpg?v=1772409917",                                  get amount(): number { return this.qty * this.price; } },
    { productid: 10, productname: "Sprite",   price: 1.20, qty: 700,  description: "List Product Sprite",   created_date: new Date(),              categoryname: "Soft Drink", images: "https://static.vecteezy.com/system/resources/previews/071/508/482/non_2x/sprite-drink-in-a-can-on-a-transparent-background-free-png.png", get amount(): number { return this.qty * this.price; } },
    { productid: 11, productname: "Vigor",    price: 1,    qty: 1000, description: "List Product Vigor",    created_date: new Date(),              categoryname: "Soft Drink", images: "https://king-mart.shop:3010/media/file/crm/uploadfile/17283842111acb176f951d31f915631d290f632a730.jpg", get amount(): number { return this.qty * this.price; } },
    { productid: 12, productname: "Provida",  price: 0.5,  qty: 800,  description: "List Product Provida",  created_date: new Date(),              categoryname: "Water",      images: "https://camhappymart.com/storage/app/public/product/2024-03-21-65fc056f632d5.png",               get amount(): number { return this.qty * this.price; } },
  ];

  get filteredProducts() {
    return this.product.filter(p => {
      const matchSearch =
        this.searchText === '' ||
        p.productid.toString().startsWith(this.searchText) ||
        p.productname.toLowerCase().startsWith(this.searchText.toLowerCase());

      const matchCategory =
        this.selectedCategory === '' ||
        p.categoryname === this.selectedCategory;
      
      return matchSearch && matchCategory;
    });
  }


  
  // Create Function DeleteProduct()
deleteProduct(id: number) {
  this.seletedId = id;
  this.showDeleteModal = true;
}

confirmDelete() {
  this.product = this.product.filter(
    (p) => p.productid !== this.seletedId
  );

  this.showDeleteModal = false;
  alert("Product delete successfully!");
}

cancelDelete() {
  this.showDeleteModal = false;
}

//Craete Function editProduct()
editProduct(product: any){
  this.editData = {...product,
    created_date: new Date(product.created_date).toISOString().split('T')[0],
  };
  this.showEditModal = true;
}  
updateProduct(){
  const index = this.product.findIndex(p => p.productid === this.editData.productid);
  if(index !== -1){
  this.product[index] = this.editData;
}
this.showEditModal = false ;
alert('Product updated successfully!');
} 

}