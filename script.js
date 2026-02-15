
document.getElementById('btn-add')
.addEventListener('click', function(){
  const textArea = document.getElementById('text-area');
  const text = textArea.value;

  if(text.trim() === "") return;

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
  if(event.target.classList.contains('delete-btn'))
    event.target.parentNode.remove();
})

