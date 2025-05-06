// const input = document.querySelector('#inputt');
// const lood = document.querySelector('.lood')
// const dlBtn = document.querySelector('#dlbtn')


// const AddBtn = document.querySelector('#addbtn')
// const node = document.querySelector('.note')

// input.addEventListener('input',(event)=>{
//     const inpit = event.target.value
//     lood.innerHTML = inpit

// })
// AddBtn.addEventListener('click',()=>{
//     let inputValue = input.value
//     let e = document.createElement('div')
//     e.className = `note grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4`
//     e.innerHTML = `
// <div class="flex justify-between items-center bg-slate-800  text-white w-[320px] flex-wrap lg:w-[210px] h-10 rounded-md ml-5 pl-2 mt-5 mr-5">
//     <input class="bg-green-500 mr-2" type="checkbox" name="" id="">
//     <h1 class="lood">${inputValue}</h1>
//     <button class="bg-red-600 h-8 px-3 rounded-md " id="dlbtn">delet</button>
//   </div>
//     `
//     node.appendChild(e)
// })

// let toDoList = localStorage.getItem("item") ? JSON.parse(localStorage.getItem("items")):[]

// document.getElementById("toDoFormId").addEventListener("submit", (e) => {
//     e.preventDefault()
//     var formDate = new FormData(e.target)
//     toDoList.push(formDate.get("toDoName"))
//     localStorage.setItem("item",JSON.stringify(toDoList))
//     location.reload()
//         fetchTheToDoList()
    
   

// })

// function deleteToDo(toDo) {
//     console.log(toDo)
//     toDoList = toDoList.filter(t=>t !== toDo)
//     localStorage.setItem("item",JSON.stringify(toDoList))
//     fetchTheToDoList()
    
// }


// function fetchTheToDoList() {
//     let toDoShowDiv = document.getElementsByClassName("note")[0]
//     toDoShowDiv.innerHTML = ``
//     for (toDo of toDoList) {

//         toDoShowDiv.innerHTML += `
//     <div class="flex justify-between items-center bg-slate-800  text-white w-[320px] flex-wrap lg:w-[210px]  rounded-md ml-5 pl-2 mt-5 mr-5">
//         <input class="bg-green-500 mr-2" type="checkbox" name="" id="">
//         <h1 class="lood">${toDo}</h1>
//         <button onclick="deleteToDo('${toDo}')" class="bg-red-600 h-8 px-3 rounded-md " id="dlbtn"><i class="ri-delete-bin-line"></i></button>
//       </div>
//         `
//     }
// }

// fetchTheToDoList()




let toDoList = localStorage.getItem("item") ? JSON.parse(localStorage.getItem("item")) : [];

document.getElementById("toDoFormId").addEventListener("submit", (e) => {
    e.preventDefault();
    let formData = new FormData(e.target);
    let newTask = {
        text: formData.get("toDoName"),
        completed: false
    };
    toDoList.push(newTask);
    localStorage.setItem("item", JSON.stringify(toDoList));
    e.target.reset(); /input ka nadiifi /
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
        <div class="flex justify-between items-center bg-gray-100 flex-wrap  text-black  h-10 rounded-md ml-5 pl-2 mt-5 mr-5">
          <input type="checkbox" ${todo.completed ? "checked" : ""} onchange="toggleCompleted(${index})">
                <span style="text-decoration:${todo.completed ? 'line-through' : 'none'}">${todo.text}</span>
                <button class="bg-red-600 text-white h-8 px-3 rounded-md "  onclick="deleteToDo(${index})"><i class="ri-delete-bin-line"></i></button>
    
        </div>
                
    
        `;
    });
}
fetchTheToDoList();
