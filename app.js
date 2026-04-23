let header = document.querySelector("header")
let btnLeft = document.querySelector(".slider .btn-left")
let btnRight = document.querySelector(".slider .btn-right")
let sliderItem = document.querySelectorAll(".profil-slider")
let menuNav = document.querySelector(".menu-hamburger")
let menuMobile = document.querySelector(".mobile-nav")
let close = document.querySelector(".btn-close")
let navLinks = document.querySelectorAll(".mobile-nav a")
const date = new Date()


navLinks.forEach((e) => {
    e.addEventListener("click", () => { menuNav.click() })
})

menuNav.addEventListener("click", () => {
    menuMobile.classList.toggle("active")
})

close.addEventListener("click", () => {
    menuNav.click()
})

window.addEventListener("scroll", () => {
    if (window.scrollY <= 400) {
        header.style.transition = "0.3s"
        header.style.background = "transparent"
    } else if (window.scrollY > 400) {
        header.style.background = "#9f112c"
        header.style.transition = "0.3s"
    }
})

let l = 0

window.addEventListener("resize", (e) => {
    btnRight.addEventListener("click", () => {
        if (e.innerWidth >= 1222) {
            if (l == -66) {
                l = -66
            } else {
                l -= 33
            }
        } else if (e.innerWidth < 1221 && e.innerWidth > 850) {
            if (l == -150) {
                l = -150
            } else {
                l -= 50
            }
        } else if (e.innerWidth < 850) {
            if (l == -400) {
                l = -400
            } else {
                l -= 100
            }
        }
        sliderItem[0].style.marginLeft = l + "%"
    })

    btnLeft.addEventListener("click", () => {
        if (e.innerWidth >= 1222) {
            if (l == 0) {
                l = 0
            } else {
                l += 33
            }
        } else if (e.innerWidth < 1221 && e.innerWidth > 850) {
            if (l == 0) {
                l = 0
            } else {
                l += 50
            }

        } else if (e.innerWidth < 850) {
            if (l == 0) {
                l = 0
            } else {
                l += 100
            }
        }

        sliderItem[0].style.marginLeft = l + "%"
    })
})

btnRight.addEventListener("click", () => {
    if (window.innerWidth >= 1277) {
        if (l == -66) {
            l = -66
        } else {
            l -= 33
        }
    } else if (window.innerWidth < 1221 && window.innerWidth > 850) {
        if (l == -150) {
            l = -150
        } else {
            l -= 50
        }
    } else if (window.innerWidth < 850) {
        if (l == -400) {
            l = -400
        } else {
            l -= 100
        }
    }
    sliderItem[0].style.marginLeft = l + "%"
})

btnLeft.addEventListener("click", () => {
    if (window.innerWidth >= 1277) {
        if (l == 0) {
            l = 0
        } else {
            l += 33
        }
    } else if (window.innerWidth < 1221 && window.innerWidth > 850) {
        if (l == 0) {
            l = 0
        } else {
            l += 50
        }

    } else if (window.innerWidth < 850) {
        if (l == 0) {
            l = 0
        } else {
            l += 100
        }
    }

    sliderItem[0].style.marginLeft = l + "%"
})

document.querySelector(".years").innerText = date.getFullYear()