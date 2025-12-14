function formatDate(dateObj) {
    const date = dateObj.toString().split(" ")
    return date[0] + "/ " + date[1] + "/ " + date[2] + "/ " + date[3] + "/ " + date[4];
}

let toDoList = localStorage.getItem("item") ? JSON.parse(localStorage.getItem("item")) : [];

document.getElementById("toDoFormId").addEventListener("submit", (e) => {
    e.preventDefault();
    let formData = new FormData(e.target);
    let newTask = {
        text: formData.get("toDoName"),
        completed: false,
        date: formatDate(new Date()) 
    };
    toDoList.push(newTask);
    localStorage.setItem("item", JSON.stringify(toDoList));
    e.target.reset();
    fetchTheToDoList();
});

function toggleCompleted(index) {
    toDoList[index].completed = !toDoList[index].completed;
    localStorage.setItem("item", JSON.stringify(toDoList));
    fetchTheToDoList();
}

function deleteToDo(index) {
    toDoList.splice(index, 1);
    localStorage.setItem("item", JSON.stringify(toDoList));
    fetchTheToDoList();
}

function fetchTheToDoList() {
    let toDoShowDiv = document.getElementsByClassName("note")[0];
    toDoShowDiv.innerHTML = "";
    toDoList.forEach((todo, index) => {
        toDoShowDiv.innerHTML += `
         <div class="relative  shadow-lg text-gray-300 border-2 text-xl border-indigo-400 min-h-[100px]   rounded-md ml-5 pl-2 mt-5 mr-5 pt-6" style="box-sizing: border-box;">
          <div class="flex justify-between  ">
            <input class="inputToDo absolute top-1 left-1 h-5 w-5" type="checkbox" ${todo.completed ? "checked" : ""} onchange="toggleCompleted(${index})">
            <button class=" text-indigo-500 text-2xl absolute top-1 right-1 rounded-md px-2" onclick="deleteToDo(${index})"><i class="ri-delete-bin-line"></i></button><br>
          </div>
           <div class="mb-5">
            <h1 class="font-bold " style="margin-top:-20px; margin-bottom:10px; text-decoration:${todo.completed ? 'line-through' : 'none'}">${todo.text}</h1>
           
           </div>
           <div class="absolute bottom-0"> 
           <h1 class="date font-bold border-t border-gray-400 text-white text-sm ">${todo.date || ''}</h1>
           </div>
        </div>
                `;
    });
}

window.onload = fetchTheToDoList;

