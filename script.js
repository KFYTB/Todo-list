const AddButton = document.getElementById("AddButton");
const inputList = document.getElementById("input-list");
const list = document.getElementById("list-item");
AddButton.addEventListener("click" , function() {
    const listItem = document.createElement("li");
    listItem.textContent = inputList.value;
    listItem.id="list-style";
    list.appendChild(listItem);
    inputList.value = "";
    const completeButton = document.createElement("button");
    completeButton.textContent = "✅";
    completeButton.id = "complete";
    listItem.appendChild(completeButton);
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "❌";
    deleteButton.id = "delete";
    listItem.appendChild(deleteButton);

    deleteButton.addEventListener("click", function(e) {
    const item = e.target.parentElement;
    list.removeChild(item);
    });

    completeButton.addEventListener("click", function(e) {
        const item = e.target.parentElement;
        this.animate([
            0%{ transform: item.style.textDecoration = "none"},
            100%{ transform: item.style.textDecoration = "line-through"}
        ]
        ,{ duration: 10000, easing: 'linear', fill: 'forwards' });
    });

});
