function showCourses() {
    fetch("http://localhost:8080/courses")
    .then((response) => response.json())
    .then((courses)=>{
        const dataTable = document.getElementById("coursetable")
        courses.forEach(course => {
            let row = `
  <tr>
    <td>${course.courseId}</td>
    <td>${course.courseName}</td>
    <td>${course.trainer}</td>
    <td>${course.durationInWeeks}</td>
  </tr>
`;
            dataTable.innerHTML+=row;
        });
    });
}

function showEnrolled() {
    fetch("http://localhost:8080/courses/enrolled")
    .then((response) => response.json())
    .then((enrolled)=>{
        const enrolledTable = document.getElementById("enrolledtable")
        enrolled.forEach(enroll => {
            let row = `
  <tr>
    <td>${enroll.name}</td>
    <td>${enroll.email}</td>
    <td>${enroll.courseName}</td>
  </tr>
`;
      enrolledTable.innerHTML+=row;
        })
    })
}