const generatebtn= document.querySelector('.generate-btn')
const colorcards= document.querySelectorAll('.color')
const hexcodes= document.querySelectorAll('.hexcode')
const cardcontainer = document.querySelector('.card-container')

generatebtn.addEventListener('click', generatecolor)
cardcontainer.addEventListener('click', function(e){
    if(e.target.classList.contains('copy-btn')){
        var hexcode = e.target.previousElementSibling.textContent;
        navigator.clipboard.writeText(hexcode)
        .then(()=>copybtn(e.target))
        .catch((e)=>console.error(e))
    }
    else if(e.target.classList.contains('color')){
        var hexcode = e.target.nextElementSibling.querySelector('.hexcode').textContent
         var copbtn= e.target.nextElementSibling.querySelector('.copy-btn')
        navigator.clipboard.writeText(hexcode)
        .then(()=>copybtn(copbtn))
        .catch((e)=>console.error(e))
    }
})

function copybtn(element){
    element.classList.remove('fa-clipboard')
    element.classList.add('fa-check')
    element.style.color = 'green'

    setTimeout(()=>{
        element.classList.add('fa-clipboard')
        element.classList.remove('fa-check')
    element.style.color = '';
    }, 1500)
}

function generatecolor(){
     let colors=[];
     for(let i=0;i<5;i++){
        colors.push(getcolor())
     }
   hexcodes.forEach( (hexcode , index) => {
    hexcode.textContent = colors[index]
    
   })
   colorcards.forEach( (colorcard , index) => {
   colorcard.style.backgroundColor = colors[index]
    
   })

}


function getcolor(){
     let color ='#'

    let letters= '0123456789ABCDEF'
   for(let i=0;i<6;i++){
    color+=letters[Math.floor(Math.random()*16)]
      }
    return color
}


