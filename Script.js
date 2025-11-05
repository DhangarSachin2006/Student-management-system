// Initial array of students
const students = [
  { id: 1, firstName: "John", lastName: "Doe", age: 20, grade: "A" },
  { id: 2, firstName: "Jane", lastName: "Smith", age: 22, grade: "B" },
  { id: 3, firstName: "Bob", lastName: "Johnson", age: 19, grade: "A" },
];

// a) Add a Student
function addStudent(id, firstName, lastName, age, grade) {
  students.push({ id, firstName, lastName, age, grade });
  console.log(`✅ Student ${firstName} added successfully!`);
}

// b) Update Student Information by ID
function updateStudent(id, updatedInfo) {
  const student = students.find(s => s.id === id);
  if (student) {
    Object.assign(student, updatedInfo);
    console.log(`✏️ Student with ID ${id} updated successfully!`);
  } else {
    console.log(`❌ Student with ID ${id} not found.`);
  }
}

// c) Delete a Student by ID
function deleteStudent(id) {
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    students.splice(index, 1);
    console.log(`🗑️ Student with ID ${id} deleted successfully!`);
  } else {
    console.log(`❌ Student with ID ${id} not found.`);
  }
}

// d) List All Students
function listStudents() {
  console.log("📋 List of all students:");
  students.forEach(s => {
    console.log(`${s.id}. ${s.firstName} ${s.lastName} - Age: ${s.age}, Grade: ${s.grade}`);
  });
}

// e) Find Students by Grade
function findStudentsByGrade(grade) {
  const result = students.filter(s => s.grade === grade);
  console.log(`🎯 Students with grade ${grade}:`);
  console.log(result);
  return result;
}

// f) Calculate Average Age
function calculateAverageAge() {
  const totalAge = students.reduce((sum, s) => sum + s.age, 0);
  const average = totalAge / students.length;
  console.log(`📊 Average age of students: ${average.toFixed(2)}`);
  return average;
}

// ---------------------------
// Testing the functions
// ---------------------------

addStudent(4, "Alice", "Brown", 21, "B");
updateStudent(2, { age: 23, grade: "A" });
deleteStudent(3);
listStudents();
findStudentsByGrade("A");
calculateAverageAge();
