/* Constructor Assignment */



class Student {
 studentName : string
 course : string
   
 constructor (Nameofstudent: string, Studentcourse: string){
    this.studentName = Nameofstudent;
    this.course = Studentcourse;
 }
  displayDetails() {
        console.log(`Student Name: ${this.studentName}`);
        console.log(`Course: ${this.course}`);
    }

}
 const Detailsofstudent1 =new  Student("Hari","Playwright with TypeScript")
 const Detailsofstudent2 =new  Student("Ram","Selenium with Java")
 Detailsofstudent1.displayDetails();
 Detailsofstudent2.displayDetails();