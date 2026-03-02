let students = [
{ id: 1, name: "Nguyen Văn A", score: 8.5, gender: "Nam" },
{ id: 2, name: "Trân Thị B", score: 4.2, gender: "Nữ" },
{ id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
{ id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
{ id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" }
];


//Yêu cầu 1
let girl = students.filter( s => s.gender === "Nữ");
console.log(girl);



// Yêu cầu 2
let studentList = students.filter( s => s.score >= 5 );

let result = studentList.map(function(student){
    return student.name;
});
console.log(result);
// Yêu cầu 3
let boyPoint = students.filter( s => s.gender === "Nam");
console.log(boyPoint)
let avg = boyPoint.reduce((sum,boyPoint)=>{
    return sum + boyPoint.score;
})

let tb = Number(avg / boyPoint.length);
console.log(tb);

