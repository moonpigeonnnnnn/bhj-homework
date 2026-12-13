
function makeActive(elem) {
    elem.classList.add('font-size_active')

}

function deleteActive() {
    let elem = document.querySelector('.font-size_active');
    if (elem) elem.classList.remove('font-size_active');
}

function makeFontSizeClass(elem) {
    let fontSizeClass;

    if (elem.matches('.font-size_small')) {
        fontSizeClass = 'book_fs-small';
    } else if (elem.matches('.font-size_big')) {
        fontSizeClass = 'book_fs-big';
    } else {
        fontSizeClass = '';
    }

    return fontSizeClass;
}

function changeFontSize(newSize) {
    let elem = document.querySelector('.book__content');
    elem.className = `book__content ${newSize}`;
}

function controlFontSize(event) {
    event.preventDefault();

    deleteActive();

    makeActive(this);

    let newSize = makeFontSizeClass(this)
    changeFontSize(newSize);

}


let controls = document.querySelectorAll('.font-size')

for (let elem of controls) {
    elem.addEventListener('click', controlFontSize);
}





