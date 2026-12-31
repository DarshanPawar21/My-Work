const input = document.getElementById("input");
const input_area = document.getElementById("input_area");
const Add_btn = document.getElementById("add-btn");
const input_priority = document.getElementById("input-priority");
const todoCollection = document.getElementById("todo_collection");
const Update_TodoButton = document.getElementById("update-btn");

let isUpdate = false;
let value_list = JSON.parse(localStorage.getItem("todos")) || [};
let index = 0;
// todo ni aadar aavata valure ne handel kravau kary kare 6e

const Handle_input = () => {
    value_list.push({
        title: input.value,
        des: input_area.value,
        priority: input_priority.value,
        iscompelated: false
    })
    localStorage.setItem("todos", JSON.stringify(value_list));
    input.value = "";
    input_priority.value = "Defult";
    displaytodo();
};

const displaytodo = () => {   // Display todo
    todoCollection.innerHTML = "";
    const values = JSON.stringify(localStorage.getItem("todes")); // local storage thi data aave 6e;
    values ||value_list.map((todo, i) => {    // vlue.list ke aadar ((todo)=)
        const div = document.createElement("div");
        div.className = "col";
        div.innerHTML = `<div class="card h-100">
          <div class="card-body">
              <input ${(todo.iscompelated) ? "checked" : ""} onclick="CompleteTodoButton(${i})" class="form-check-input shadow-sm border ${todo.priority == 'High' ? 'border-danger' : (todo.priority == 'Medium') ? 'border-success' : 'border-warning'}" type="checkbox" value="option1">
             ${(todo.iscompelated) ? `<del><span class="ms-2">${todo.title}</span></del>` : `<span class="ms-2">${todo.title}</span>`}
            <p class="card-text">${todo.des}</p>
            <i onclick = "RemoveTodo(${i})"  class="ri-delete-back-2-line ms-2 d-flex mt-1"></i>
        <i onclick="ShowUpdateTodo(${i})" class="ri-pencil-line ms-2 d-flex mt-1"></i>
          </div>
        </div>
        </div>`;

        todoCollection.appendChild(div);
    })
}
const RemoveTodo = (i) => {
    value_list.splice(i, 1);
    localStorage.setItem("todos", JSON.stringify(value_list));
    displaytodo();
}
const CompleteTodoButton = (i) => {
    if (value_list[i].iscompelated) {
        value_list[i].iscompelated = false;
    } else {
        value_list[i].iscompelated = true;
    }
    localStorage.setItem("todos", JSON.stringify(value_list));
    displaytodo();
}
const ShowUpdateTodo = (i) => {
    // console.log(value_list[i].title);
    index = i;
    input.value = value_list[i].title;
    input_area.value = value_list[i].des;
    input_priority.value = value_list[i].priority;
    Add_btn.textContent = "update Todo";
    Add_btn.classList = "d-none";
    Update_TodoButton.className = "btn btn-primary";
}
const HandleUpdateTodo = () => {
    value_list[index].title = input.value;
    value_list[index].des = input_area.value;
    value_list[index].priority = input_priority.value;
    value_list[index].iscompelated = false;
    localStorage.setItem("todos", JSON.stringify(value_list));
    input.value = "";
    input_priority.textContent = "Defult"
    Update_TodoButton.classList = "d-none";
    Add_btn.className = "btn btn-primary";
    displaytodo();
}
const DisplayButton = () => {
    if (isUpdate) {
    } else {
        Update_TodoButton.classList = "d-none"
    }
}
Add_btn.addEventListener("click", Handle_input);
Update_TodoButton.addEventListener("click", HandleUpdateTodo);
DisplayButton();
displaytodo();
