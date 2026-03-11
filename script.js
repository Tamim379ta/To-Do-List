let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const add = document.getElementById('list-item');

tasks.forEach(function(task){

  const newList = document.createElement('li');
  newList.innerText = task;
  newList.classList.add('list');

  const deleteBtn = document.createElement('button');
  deleteBtn.innerText = '❌';
  deleteBtn.classList.add('delete-btn');

  newList.appendChild(deleteBtn);
  add.appendChild(newList);

});


document.getElementById('btn-add')
.addEventListener('click', function(){
  const textArea = document.getElementById('text-area');
  const text = textArea.value;

  if(text.trim() === "") return;
  tasks.push(text);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  const add = document.getElementById('list-item');

  const newList = document.createElement('li');
  newList.innerText = text;
  newList.classList.add('list');

  const deleteBtn = document.createElement('button');
  deleteBtn.innerText = '❌';
  deleteBtn.classList.add('delete-btn');

  newList.appendChild(deleteBtn);
  add.appendChild(newList);
  textArea.value = '';

})



document.getElementById('list-item')
.addEventListener('click', function(event){

  if(event.target.classList.contains('delete-btn')){

    const li = event.target.parentNode;
    const text = li.firstChild.textContent;

    tasks = tasks.filter(task => task !== text);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    li.remove();

  }

})


