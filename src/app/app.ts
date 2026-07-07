import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  studentForm: FormGroup;

  students: any[] = [];
  editIndex:number=-1;

  constructor(private fb: FormBuilder) {

    this.studentForm = this.fb.group({

      name: [''],
      phone: [''],
      email: [''],
      age: [''],
      course: ['']

    });

  }

 addStudent() {

  if (this.editIndex == -1) {

    // Add a new student
    this.students.push(this.studentForm.value);

  } else {

    // Update existing student
    this.students[this.editIndex] = this.studentForm.value;

    // Reset edit mode
    this.editIndex = -1;

  }

  // Clear the form
  this.studentForm.reset();

}
  editStudent(index:number){


this.studentForm.patchValue(this.students[index]);

this.editIndex=index;


}
deleteStudent(index:number){

    this.students.splice(index,1);

}

}