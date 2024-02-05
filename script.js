// obter elementos.
const inputAddTask = document.querySelector('#texto-tarefa');
const buttonCreateTask = document.querySelector('#criar-tarefa');
const ol = document.querySelector('#lista-tarefas');
const buttonClearAll = document.querySelector('#apaga-tudo');
const buttonRemoveFinished = document.querySelector('#remover-finalizados');
const buttonSaveTasks = document.querySelector('#salvar-tarefas');
const buttonMoveUp = document.querySelector('#mover-cima');
const buttonMoveDown = document.querySelector('#mover-baixo');
const buttonRemoveSelected = document.querySelector('#remover-selecionado');

// configurar elementos.
inputAddTask.classList.add('inline-block-widgets');
buttonCreateTask.classList.add('inline-block-widgets');
buttonCreateTask.innerText = 'adicionar item';
buttonClearAll.classList.add('inline-block-widgets');
buttonClearAll.innerText = 'apagar tudo';
buttonRemoveFinished.classList.add('inline-block-widgets');
buttonRemoveFinished.innerText = 'remover finalizados';
buttonSaveTasks.classList.add('inline-block-widgets');
buttonSaveTasks.innerText = 'salvar tarefas';
buttonMoveUp.classList.add('inline-block-widgets');
buttonMoveUp.innerText = 'mover para cima';
buttonMoveDown.classList.add('inline-block-widgets');
buttonMoveDown.innerText = 'mover para baixo';
buttonRemoveSelected.classList.add('inline-block-widgets');
buttonRemoveSelected.innerText = 'remover selecionado';

function getSavedTasks() {
  const liContents = JSON.parse(window.localStorage.getItem('liContents'));
  return liContents;
}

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

function createTask(event, liContents) {
  let newLineItem = document.createElement('li');
  if (liContents) {
    newLineItem.innerHTML = liContents[0];
    newLineItem.className = liContents[1];
  } else {
    newLineItem.innerText = inputAddTask.value;
  }
  newLineItem.addEventListener('click', changeBgToGray);
  newLineItem.addEventListener('dblclick', taskFinalized);
  ol.appendChild(newLineItem);
  inputAddTask.value = '';
}

// adicionando itens antigos à página.
const liContentsHTML = getSavedTasks();
if (liContentsHTML) {
  for (let indexLi = 0; indexLi < liContentsHTML.length; indexLi += 1) {
    const liContent = liContentsHTML[indexLi];
    createTask('', liContent);
  }
}

buttonCreateTask.addEventListener('click', createTask);

function removeAll() {
  while (ol.firstElementChild) {
    ol.removeChild(ol.firstElementChild);
  }
}

buttonClearAll.addEventListener('click', removeAll);

function removeFinished() {
  for (let indexLi = 0; indexLi < ol.children.length; indexLi += 1) {
    const li = ol.children[indexLi];
    if (li.classList.contains('completed')) {
      ol.removeChild(li);
      indexLi -= 1;
    }
  }
}

buttonRemoveFinished.addEventListener('click', removeFinished);

function saveTasks() {
  const length = ol.children.length;
  const liContents = [];
  for (let indexLi = 0; indexLi < length; indexLi += 1) {
    const li = ol.children[indexLi];
    liContents.push([li.innerText, li.className]);
  }
  window.localStorage.setItem('liContents', JSON.stringify(liContents));
}

buttonSaveTasks.addEventListener('click', saveTasks);

function moveUp(event) {
  const li = document.querySelector('.selected');
  if (li) {
    if (li.previousElementSibling) {
      ol.insertBefore(li, li.previousElementSibling);
    }
  }
}

buttonMoveUp.addEventListener('click', moveUp);

function insertAfter(newNode, referenceNode) {
  referenceNode.parentNode.insertBefore(newNode, referenceNode.nextSibling);
}

function moveDown(event) {
  const li = document.querySelector('.selected');
  if (li) {
    if (li.nextElementSibling) {
      insertAfter(li, li.nextElementSibling);
    }
  }
}

buttonMoveDown.addEventListener('click', moveDown);

function removeSelected() {
  const li = document.querySelector('.selected');
  if (li) {
    ol.removeChild(li);
  }
}

buttonRemoveSelected.addEventListener('click', removeSelected);