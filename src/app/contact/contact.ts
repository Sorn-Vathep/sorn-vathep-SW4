import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [CommonModule,FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
contact={
  fullname:"",
  email:"",
  phone:"",
  message:"",
};

listcontact:any[]=[];
editIndex: number = -1;
deleteIndex: number = 0;

  saveData(){
    if(!this.contact.fullname||
      !this.contact.email||
      !this.contact.phone||
      !this.contact.message){
        alert("Please Input All Fields")
        return;
    };

  if(this.editIndex == -1){
      this.listcontact.push({
      fullname: this.contact.fullname,
      email: this.contact.email,
      phone: this.contact.phone,
      message: this.contact.message
    });
    alert("Contact Add Successfully1!");
  }else{
    // Update Contact Information
    this.listcontact[this.editIndex] ={
      fullname:this.contact.fullname,
      email:this.contact.email,
      phone:this.contact.phone,
      message:this.contact.message
    }
    alert("Contact Update Successfully!");
    this.editIndex= -1;
  };

    this.contact.fullname='';
    this.contact.email='';
    this.contact.phone='';
    this.contact.message='';
  };

  editData(index: number){
    this.contact ={
      fullname:this.listcontact[index].fullname,
      email:this.listcontact[index].email,
      phone:this.listcontact[index].phone,
      message:this.listcontact[index].message
    };
    this.editIndex = index;
  };

  deleteData(index: number){
   if(confirm("Are You Sure Do You Want To Delete Contact?")){
    this.listcontact.splice(index,1);
    if(this.editIndex == index ){
      this.editIndex == -1 ;
    }
   }
  };

}
