const navBar = document.getElementById('navBar')
const navPages = [
    document.getElementById('home'),
    document.getElementById('userPage'),
    document.getElementById('settings')
]
navBar.querySelectorAll('button').forEach((b, i) => {
    b.addEventListener('click', () => {
        console.log(i)
        navPages.forEach(p => p.removeAttribute('style'))
        navPages[i].style.display = 'block'
        navBar.querySelectorAll('button').forEach(a => a.removeAttribute('class'))
        b.classList.add('inSection')
    })
})