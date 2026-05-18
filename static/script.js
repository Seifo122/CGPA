function addSubject(){

    let subjectDiv = document.createElement("div");

    subjectDiv.classList.add("subject");

    subjectDiv.innerHTML = `

        <input type="text" placeholder="Subject Name">

        <input type="number" placeholder="Credit Hours">

        <select>
            <option value="4">A</option>
            <option value="3.7">A-</option>
            <option value="3.3">B+</option>
            <option value="3">B</option>
            <option value="2.7">B-</option>
            <option value="2.3">C+</option>
            <option value="2">C</option>
            <option value="1.7">C-</option>
            <option value="1.3">D+</option>
            <option value="1">D</option>
            <option value="0">F</option>
        </select>

    `;

    document.getElementById("subjects").appendChild(subjectDiv);
}



function calculateGPA(){

    let subjects = document.querySelectorAll(".subject");

    let totalPoints = 0;

    let totalHours = 0;

    subjects.forEach(subject => {

        let hours = parseFloat(subject.children[1].value);

        let grade = parseFloat(subject.children[2].value);

        if(!isNaN(hours)){

            totalPoints += hours * grade;

            totalHours += hours;
        }

    });

    let gpa = totalPoints / totalHours;

    document.getElementById("result").innerText =
        "GPA: " + gpa.toFixed(2);
}



function calculateCGPA(){

    let subjects = document.querySelectorAll(".subject");

    let totalPoints = 0;

    let totalHours = 0;

    subjects.forEach(subject => {

        let hours = parseFloat(subject.children[1].value);

        let grade = parseFloat(subject.children[2].value);

        if(!isNaN(hours)){

            totalPoints += hours * grade;

            totalHours += hours;
        }

    });

    let newGPA = totalPoints / totalHours;

    let oldCgpa =
        parseFloat(document.getElementById("oldCgpa").value);

    let completedHours =
        parseFloat(document.getElementById("completedHours").value);

    let cgpa =
        ((oldCgpa * completedHours) + (newGPA * totalHours))
        /
        (completedHours + totalHours);

    document.getElementById("cgpaResult").innerText =
        "CGPA: " + cgpa.toFixed(2);
}