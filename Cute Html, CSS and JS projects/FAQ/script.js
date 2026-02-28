const container= document.getElementsByClassName('container')



for (let index = 0; index < container.length; index++) {
    container[index].addEventListener('click',function(){
        this.classList.toggle('active')
    })
    
}