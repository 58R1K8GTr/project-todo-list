// obter elementos.
const inputAddTask = document.querySelector('#texto-tarefa');
const buttonCreateTask = document.querySelector('#criar-tarefa');
const ol = document.querySelector('#lista-tarefas');

// configurar elementos.
inputAddTask.classList.add('inline-block-widgets');
buttonCreateTask.classList.add('inline-block-widgets');
buttonCreateTask.innerText = 'apagar texto';

function clearText(event) {
  const newLineItem = document.createElement('li');
  newLineItem.innerText = inputAddTask.value;
  ol.appendChild(newLineItem);
  inputAddTask.value = '';
}

buttonCreateTask.addEventListener('click', clearText);