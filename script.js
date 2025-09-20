let hamburger = document.getElementsById('hamburger')
let navcard = document.querySelector('.navcard')

const showNavcard = () => {
   navcard.classList.add('show')
}

const removeNavcard = () => {
   navcard.classList.remove('show')
}