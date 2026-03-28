let students = [
    {
        name: "Priya",
        marks: [80, 75, 90]
    },
    {
        name: "Rahul",
        marks: [70, 85, 60]
    }
];

students.forEach(student => {
    let total = 0;

    student.marks.forEach(mark => {
        total += mark;
    });

    let average = total / student.marks.length;

    console.log(student.name + " Average:", average);
});