const items = document.querySelectorAll('li')
const surfaces = document.querySelectorAll('.boards')
const deletebutton = document.querySelector('#delete')
const addbutton = document.querySelector('#add')
const input = document.querySelector('#input-bar')

addbutton.addEventListener('click',addnewcard)
input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addnewcard();
    }
});


function addnewcard(){
   var inputbar= document.querySelector('#input-bar')
    var content = inputbar.value.trim()
if (content === '')
  {return}  
const li = document.createElement('li')
li.textContent = content;
li.id = `item-${Date.now()}`
li.setAttribute('draggable', 'true')
 const todoBoard = document.querySelector('#todo')
  const todoList = todoBoard.querySelector('ul')
  todoList.append(li)
  inputbar.value = ''
  li.addEventListener('dragstart', dragstart);
li.addEventListener('dragend', dragend);


}

items.forEach((item) => {
    item.addEventListener('dragstart', dragstart)
    item.addEventListener('dragend', dragend)
})
surfaces.forEach((surface) => {
    surface.addEventListener('dragover', dragover)
    surface.addEventListener('dragenter', dragenter)
    surface.addEventListener('dragleave', dragleave)
    surface.addEventListener('drop', dragdrop)
})

deletebutton.addEventListener('dragover', dragover)
deletebutton.addEventListener('dragenter', deletedragenter)
deletebutton.addEventListener('dragleave', dragleave)
deletebutton.addEventListener('drop', deletedragdrop)


function dragstart(e) {
    e.dataTransfer.setData('text/plain', e.target.id)
}
function dragend(e) {
    console.log('drag ended')
}
function dragover(e) {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move";
}
function dragenter(e) {
    e.preventDefault()
    this.style.backgroundColor = 'darkgrey'
}

function deletedragenter(e) {
    e.preventDefault()
    this.style.color = 'darkred'
}

function dragleave(e) {
    e.preventDefault()
    this.style.backgroundColor = ''
    this.style.color=""
}
function dragdrop(e) {

    e.preventDefault()
    const data = e.dataTransfer.getData('text/plain')
    this.append(document.getElementById(data))

    this.style.backgroundColor = ''


}

function deletedragdrop(e) {
    e.preventDefault()
    const data = e.dataTransfer.getData('text/plain')
    var element = document.getElementById(data)
    element.remove()
    this.style.color= 'red'

}
