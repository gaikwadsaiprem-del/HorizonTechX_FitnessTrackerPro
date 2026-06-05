let workouts =
JSON.parse(localStorage.getItem("workouts")) || [];

let goal =
localStorage.getItem("goal") || 500;

displayWorkouts();

function addWorkout(){

let workout =
document.getElementById("workout").value;

let duration =
document.getElementById("duration").value;

let calories =
document.getElementById("calories").value;

if(workout && duration && calories){

workouts.push({
workout,
duration,
calories
});

localStorage.setItem(
"workouts",
JSON.stringify(workouts)
);

displayWorkouts();

document.getElementById("workout").value="";
document.getElementById("duration").value="";
document.getElementById("calories").value="";
}
}

function displayWorkouts(){

let table =
document.getElementById("workoutTable");

table.innerHTML="";

let totalCalories = 0;
let totalMinutes = 0;

workouts.forEach((item,index)=>{

totalCalories += Number(item.calories);
totalMinutes += Number(item.duration);

table.innerHTML += `
<tr>
<td>${item.workout}</td>
<td>${item.duration} min</td>
<td>${item.calories}</td>
<td>
<button onclick="deleteWorkout(${index})">
Delete
</button>
</td>
</tr>
`;

});

document.getElementById("totalWorkouts").innerText =
workouts.length;

document.getElementById("totalCaloriesCard").innerText =
totalCalories;

document.getElementById("totalMinutes").innerText =
totalMinutes;

let percent =
Math.min((totalCalories/goal)*100,100);

document.getElementById("progress-bar")
.style.width = percent + "%";

document.getElementById("progressText")
.innerText =
totalCalories + " / " + goal + " Calories";
}

function deleteWorkout(index){

workouts.splice(index,1);

localStorage.setItem(
"workouts",
JSON.stringify(workouts)
);

displayWorkouts();
}

function setGoal(){

goal =
document.getElementById("goal").value;

localStorage.setItem(
"goal",
goal
);

displayWorkouts();
}

function calculateBMI(){

let height =
document.getElementById("height").value / 100;

let weight =
document.getElementById("weight").value;

let bmi =
(weight / (height * height)).toFixed(2);

document.getElementById("bmiResult")
.innerText =
"BMI : " + bmi;
}

function searchWorkout() {

    let input =
    document.getElementById("search")
    .value.toLowerCase();

    let table =
    document.getElementById("workoutTable");

    let rows =
    table.getElementsByTagName("tr");

    for(let i = 0; i < rows.length; i++) {

        let text =
        rows[i].textContent.toLowerCase();

        if(text.includes(input)) {

            rows[i].style.display = "";

        } else {

            rows[i].style.display = "none";

        }

    }
}

function toggleDarkMode(){

document.body.classList.toggle("dark");

}