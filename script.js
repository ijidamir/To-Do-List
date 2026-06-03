    
const taskInput = document.querySelector('#newtask input');
const pushBtn = document.querySelector( '#push');



pushBtn.onclick= function() {
    if ( taskInput. value.length == 0 ){
        alert("please enter task")

    }

  else {

       let taskList = document.querySelector(".tasks")

       let task = document.createElement("div")
       task.classList.add("task")

       let taskName = document.createElement("span");
       taskName.classList.add("task-name")

       let removeBtn = document.createElement("button");
       removeBtn.classList.add("remove-btn")

       removeBtn.textContent = "remove"

       taskName.textContent =taskInput.value;

      

       task.appendChild( taskName);
       task.appendChild(removeBtn)
        taskList.appendChild(task );
        

        let currentTasks= document.querySelectorAll(".remove-btn");
        for(let i=0 ; i< currentTasks.length; i++){
            currentTasks[i].onclick = function(){
                this.parentNode.remove();
            }
        }

        
        let tasks=document.querySelectorAll(".tasks");
        for(let i=0 ; i < tasks.length;i++){
            tasks[i].onclick = function(){
                this.classList.toggle('completed')
            }
        }
    }
}





