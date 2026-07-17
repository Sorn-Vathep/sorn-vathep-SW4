import { HttpClient, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  api="https://dummyjson.com/products";
  constructor (private http:HttpClient){}

// getProduct(): Observable<any> {
//   return this.http.get(this.api).pipe(
//     catchError((err) => {
//       console.error('Error fetching product:', err);
//       return throwError(() => err);
//     })
// )};


getProduct(allproduct: number=200):Observable<any>{
    return this.http.get<any>(`${this.api}?limit=${allproduct}`)
    

    // catch 
  } ;



}
