let input = document.getElementById("task");
let add = document.getElementById("add");
let result = document.getElementById("result");

let oldText = "";

add.onclick = function () {
  if (input.value == "") {
    alert("Please enter task");
  } else {
    if (add.innerHTML == "Add") {
      let card = document.createElement("div");
      card.className = "card";

      let p = document.createElement("p");
      p.innerHTML = input.value;

      let btnBox = document.createElement("div");
      btnBox.className = "btnBox";

      let doneBtn = document.createElement("button");
      doneBtn.innerHTML = "Done";
      doneBtn.className = "done";

      let editBtn = document.createElement("button");
      editBtn.innerHTML = "Edit";
      editBtn.className = "edit";

      let deleteBtn = document.createElement("button");
      deleteBtn.innerHTML = "Delete";
      deleteBtn.className = "delete";

      doneBtn.onclick = function () {
        p.style.textDecoration = "line-through";
        p.style.color = "gray";
      }

      editBtn.onclick = function () {
        input.value = p.innerHTML;
        oldText = p;
        add.innerHTML = "Update";
      }

      deleteBtn.onclick = function () {
        card.remove();
      }

      btnBox.appendChild(doneBtn);
      btnBox.appendChild(editBtn);
      btnBox.appendChild(deleteBtn);

      card.appendChild(p);
      card.appendChild(btnBox);

      result.appendChild(card);
      input.value = "";
    } else {
      oldText.innerHTML = input.value;
      input.value = "";
      add.innerHTML = "Add";
    }
  }
}