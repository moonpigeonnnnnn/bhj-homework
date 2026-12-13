

function isVisible(elem) {
    let coords = elem.getBoundingClientRect();

    let windowHeight = document.documentElement.clientHeight;

    let topVisible = coords.top > 0 && coords.top < windowHeight;

    return topVisible

}

function showVisible() {
    for (let img of document.querySelectorAll('.reveal')) {

        if (isVisible(img)) {
            img.classList.add('reveal_active');
        }
    }
}


showVisible();
window.onscroll = showVisible;