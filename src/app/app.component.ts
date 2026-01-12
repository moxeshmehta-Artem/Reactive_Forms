import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl,ReactiveFormsModule,FormGroup, FormsModule, Validators} from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule,NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title(title: any) {
    throw new Error('Method not implemented.');
  }
 
loginForm =new FormGroup({
   name : new FormControl('',[Validators.required]),
   email: new FormControl('',[Validators.required,Validators.maxLength(50)]),
  password : new FormControl('',[Validators.required,Validators.minLength(5),Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$')]),
})
  displayValue()
  { 
    console.log(this.loginForm.value.name);

  }
  get name()
  {
    return this.loginForm.get('name');
  }
  get email()
  {
    return this.loginForm.get('email');
  }
  get pass()
  {
    return this.loginForm.get('password');
  }
  // setValue()
  // {
  //   this.loginForm.get('name')?.setValue('Moxesh');
  // }
}
