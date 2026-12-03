let studentName = "kanishka";
let subject1 = 85;
let subject2 = 78;
let subject3 = 88;

let totalMarks = subject1 + subject2 + subject3;
let percentage = (totalMarks / 300) * 100;

console.log("Student Name:", studentName);
console.log("Marks:", subject1, subject2, subject3);
console.log("Total Marks:", totalMarks + " / 300");
console.log("Percentage:", percentage.toFixed(2) + "%");

let grade;
if (percentage >= 75) {
  grade = "A";
} else if (percentage >= 60) {
  grade = "B";
} else if (percentage >= 40) {
  grade = "C";
} else {
  grade = "Fail";
}
console.log("Grade:", grade);

if (percentage > 80 && subject1 > 60 && subject2 > 60 && subject3 > 60) {
  console.log("Scholarship Status: Eligible for scholarship");
} else {
  console.log("Scholarship Status: Not eligible for scholarship");
}

console.log("\nEven numbers from 1 to 20:");
let evenSum = 0;

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
    evenSum += i;
  }
}

console.log("Sum of even numbers from 1 to 20:", evenSum);