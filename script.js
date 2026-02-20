const getColorBtn = document.getElementById('get-color-btn')
const seedColor = document.getElementById('seed-color')
const colorScheme = document.getElementById('select-color')

const colorBlocks = document.querySelectorAll('.color')
const colorNamess = document.querySelectorAll('.color-name')

let colours = []

getColorBtn.addEventListener('click', getColorScheme)
window.addEventListener('resize', mobileText)

function getColorScheme() {
    
    const selectedColor = seedColor.value.slice(1)
    const selectedColorScheme = colorScheme.value
    colours = []

    fetch(`https://www.thecolorapi.com/scheme?hex=${selectedColor}&mode=${selectedColorScheme}`)
        .then(r => r.json())
        .then(data => {
            colours = data.colors.map(color => color.hex.value)
            renderColorScheme()
        })
}

function renderColorScheme() {
    colorBlocks.forEach((block, index) => {
        block.style.backgroundColor = colours[index]
    })

    colorNamess.forEach((name, index) => {
        name.textContent = colours[index]
    })

    mobileText()
}

function mobileText() {
    const isMobile = window.innerWidth <= 490
    colorBlocks.forEach((block, index) => {
        block.textContent = isMobile ? colours[index] : ''
    })

}
