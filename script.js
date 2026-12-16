const students = [
    {id: 1, name:"Paresh Prajapati", marks: "88%", class:"12th", address:"Kalol"},
    {id: 1, name:"Ankit Prajapati", marks: "80%", class:"4th", address:"Kalol"},
    {id: 1, name:"Sandip Prajapati", marks: "78%", class:"10th", address:"Kalol"},
    {id: 1, name:"Dhruv Rajkotiya", marks: "85%", class:"6th", address:"Hydrabad"},
    {id: 1, name:"Ankit Poshiya", marks: "75%", class:"10th", address:"Rajkot"},
    {id: 1, name:"Jayraj Radadiya", marks: "77%", class:"8th", address:"Ahmedabad"},
    {id: 1, name:"Kevin Sonani", marks: "70%", class:"9th", address:"Ahmedabad"},
    {id: 1, name:"Vishal Patel", marks: "72%", class:"9th", address:"Kadi"},
    {id: 1, name:"Vikas Patel", marks: "71%", class:"10th", address:"Ahmedabad"},
    {id: 1, name:"Deepak Sachde", marks: "81%", class:"4th", address:"Bhuj"},
    {id: 1, name:"Avani Patel", marks: "85%", class:"5th", address:"Bhuj"}
]

let divStudents = document.getElementById("students");
const btnSearch = document.getElementById("search");
const btnClear = document.getElementById("clear");
const txtSearch = document.getElementById("txtSearch");

const studentsContent = students.map((student) => {
        return `<div class="studentCard">
                    <p>Student Name: <span >${student.name}</span></p>
                    <p>Marks: <span>${student.marks}</span></p>
                    <p>Class: <span>${student.class}</span></p>
                    <p>Address: <span>${student.address}</span></p>
                </div>`
});
divStudents.innerHTML =  studentsContent.join('');


btnSearch.onclick = () =>{
    const inputSearch = txtSearch.value;

    const filterStudentsContent = students
                            .filter((student) => student.name.toLocaleLowerCase().startsWith(inputSearch.toLocaleLowerCase()))
                            .map((student) => {
                                                return `<div class="studentCard">
                                                            <p>Student Name: <span >${student.name}</span></p>
                                                            <p>Marks: <span>${student.marks}</span></p>
                                                            <p>Class: <span>${student.class}</span></p>
                                                            <p>Address: <span>${student.address}</span></p>
                                                        </div>`
                            });
    
    divStudents.innerHTML = filterStudentsContent.join('');
};

btnClear.onclick = ()=>{
    txtSearch.value = "";
    divStudents.innerHTML =  studentsContent.join('');
};