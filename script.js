// obter elementos.
const inputAddTask = document.querySelector('#texto-tarefa');
const buttonCreateTask = document.querySelector('#criar-tarefa');
const ol = document.querySelector('#lista-tarefas');

// configurar elementos.
inputAddTask.classList.add('inline-block-widgets');
buttonCreateTask.classList.add('inline-block-widgets');
buttonCreateTask.innerText = 'adicionar item';

function changeBgToGray(event) {
  const oldSelected = document.querySelector('.selected');
  if (oldSelected) {
    oldSelected.classList.remove('selected');
    oldSelected.style.backgroundColor = 'white';
  }
  event.target.style.backgroundColor = 'gray';
  event.target.classList.add('selected');
}

function clearText(event) {
  const newLineItem = document.createElement('li');
  newLineItem.innerText = inputAddTask.value;
  newLineItem.addEventListener('click', changeBgToGray);
  ol.appendChild(newLineItem);
  inputAddTask.value = '';
}

buttonCreateTask.addEventListener('click', clearText);
