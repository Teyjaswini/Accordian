const cl = console.log;

const accHeads = [...document.querySelectorAll('.accHead')]

function onHeadClick(eve){
    let getClassName = eve.target.className
    let getActive = document.querySelector('.accHead.active')

    // if(getActive){
    //     getActive.classList.remove('active')
    // }

    getActive?.classList.remove('active')

    eve.target.classList.add('active')


    if(getClassName.includes('active')){
        eve.target.classList.remove('active')
    }else{
        eve.target.classList.add('active')
    }



}

accHeads.forEach(h4 => {
    h4.addEventListener('click',onHeadClick)
})








































