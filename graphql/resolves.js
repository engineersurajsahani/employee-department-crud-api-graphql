const Department = require("../models/Department");
const Employee = require("../models/Employee");

const resolves = {
  Query: {
    async getDepartments() {
      const departments = await Department.find();
      return departments;
    },

    async getDepartment(_, { id }) {
      const department = await Department.findById(id);
      if (!department) {
        throw new Error("Department not found");
      }
      return department;
    },

    async getEmployees() {
      const employees = await Employee.find();
      return employees;
    },

    async getEmployee(_, { id }) {
      const employee = await Employee.findById(id);
      if (!employee) {
        throw new Error("Employee not found");
      }
      return employee;
    },
  },

  Mutation:{

    async createDepartment(_,{data}){
        const newDepartment={
            name:data.name,
            description:data.description
        };

        const department=new Department(newDepartment);
        await department.save();

        return department;
    },

    async updateDepartment(_,{id,data}){
        const department=await Department.findByIdAndUpdate(id,data,{new:true});
        if(!department){
            throw new Error("Department not found");
        }
        return department;
    },

    async deleteDepartment(_,{id}){
        const department=await Department.findByIdAndDelete(id);
        if(!department){
            throw new Error("Department not found");
        }
        return department;
    },

    async createEmployee(_,{data}){
        const newEmployee={
            name:data.name,
            email:data.email,
            role:data.role,
            department:data.department,
            salary:data.salary
        };

        const employee=new Employee(newEmployee);
        await employee.save();

        return employee;
    },

    async updateEmployee(_,{id,data}){
        const employee=await Employee.findByIdAndUpdate(id,data,{new:true});
        if(!employee){
            throw new Error("Employee not found");
        }
        return employee;
    },

    async deleteEmployee(_,{id}){
        const employee=await Employee.findByIdAndDelete(id);
        if(!employee){
            throw new Error("Employee not found");
        }
        return employee;
    }
  }
};

module.exports = resolves;
