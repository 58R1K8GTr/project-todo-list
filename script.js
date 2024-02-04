// obter elementos.
const inputAddTask = document.querySelector('#texto-tarefa');
const buttonCreateTask = document.querySelector('#criar-tarefa');
const ol = document.querySelector('#lista-tarefas');
const buttonClearAll = document.querySelector('#apaga-tudo');
const buttonRemoveFinished = document.querySelector('#remover-finalizados');

// configurar elementos.
inputAddTask.classList.add('inline-block-widgets');
buttonCreateTask.classList.add('inline-block-widgets');
buttonCreateTask.innerText = 'adicionar item';
buttonClearAll.classList.add('inline-block-widgets');
buttonClearAll.innerText = 'apagar tudo';
buttonRemoveFinished.classList.add('inline-block-widgets');
buttonRemoveFinished.innerText = 'remover finalizados';

function changeBgToGray(event) {
  const oldSelected = document.querySelector('.selected');
  if (oldSelected) {
    oldSelected.classList.remove('selected');
    oldSelected.style.backgroundColor = 'white';
  }
  event.target.style.backgroundColor = 'gray';
  event.target.classList.add('selected');
}

function taskFinalized(event) {
  (!event.target.classList.contains('completed'))
    ? event.target.classList.add('completed')
    : event.target.classList.remove('completed');
}

function clearText(event) {
  const newLineItem = document.createElement('li');
  newLineItem.innerText = inputAddTask.value;
  newLineItem.addEventListener('click', changeBgToGray);
  newLineItem.addEventListener('dblclick', taskFinalized);
  ol.appendChild(newLineItem);
  inputAddTask.value = '';
}

buttonCreateTask.addEventListener('click', clearText);

function clearAll() {
  while (ol.firstElementChild) {
    ol.removeChild(ol.firstElementChild);
  }
}

buttonClearAll.addEventListener('click', clearAll);

function removeFinished() {
  const length = ol.children.length;
  for (let indexLi = 0; indexLi < length; indexLi += 1) {
    const li = ol.children[indexLi];
    if (li.classList.contains('completed')) {
      ol.removeChild(li);
    }
  }
}

buttonRemoveFinished.addEventListener('click', removeFinished);