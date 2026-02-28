var model=document.getElementById('model')
var openButton= document.getElementById('find-btn')
var closeButton= document.getElementById('close-button')

openButton.addEventListener('click', showmodel)
function showmodel(){
    model.style.display='flex';
    openButton.style.display='none';


}

closeButton.addEventListener('click', showbutton)
function showbutton(){
      model.style.display='none';
    openButton.style.display='flex';
}

