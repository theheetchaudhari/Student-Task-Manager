//This Select element from HTML
const form = document.querySelector("form");
const input = document.querySelector("input");
const list = document.querySelector("ol");

form.addEventListener("submit", function(e)
{
    e.preventDefault(); 
    
    const tasktext = input.value;
    
    if(tasktext == ""){
        alert("Please Enter the Task First !!");
        return;
    }
    
    const mylist = document.createElement("li");
    mylist.textContent = tasktext;
    const mydeleteBtn = document.createElement("button");
    mydeleteBtn.textContent = "❌";
    
    mylist.appendChild(mydeleteBtn);
    
    list.appendChild(mylist);
    input.value= "";
    
    mydeleteBtn.addEventListener("click", function(){
        mylist.remove();
    })

    
})