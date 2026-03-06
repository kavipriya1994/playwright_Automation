class employee{
    constructor(name,age){
        this.name=name;
        this.age=age;
   }
  getEmployeeDetails() {
    return `Employee Name: ${this.name} and Age: ${this.age}`;
    console.log(`Employee Name: ${this.name} and Age: ${this.age}`);
  } 
}

  let newEmployee=new employee("kavi",24);
  newEmployee.getEmployeeDetails();