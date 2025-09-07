// destructuring in javaScript
const course={
    name:"JS",
    id:"213A",
    Teacher:"Ayush"
};
console.log(course.Teacher);

const{Teacher}=course;
console.log(Teacher);

const {Teacher:tc}=course;
console.log(tc);
