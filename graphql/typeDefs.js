const {gql}=require('apollo-server-express');

const typeDefs=gql`

type Department{
    _id:ID
    name:String
    description:String
}

type Employee{
    _id:ID
    name:String
    email:String
    role:String
    department:String
    salary:Float
}

input departmentCreate{
    name:String
    description:String
}

input employeeCreate{
    name:String
    email:String
    role:String
    department:String
    salary:Float
}

input departmentUpdate{
    name:String
    description:String
}

input employeeUpdate{
    name:String
    email:String
    role:String
    department:String
    salary:Float
}

type Query{
    getDepartments:[Department]
    getDepartment(id:ID):Department
    getEmployees:[Employee]
    getEmployee(id:ID):Employee
}

type Mutation{
    createDepartment(data:departmentCreate):Department
    updateDepartment(id:ID,data:departmentUpdate):Department
    deleteDepartment(id:ID):Department


    createEmployee(data:employeeCreate):Employee
    updateEmployee(id:ID,data:employeeUpdate):Employee
    deleteEmployee(id:ID):Employee
}


`

module.exports=typeDefs;