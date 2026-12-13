
function checkActive(elem) {
    return elem.matches('.rotator__case_active');
}

function deleteActive(elem) {
    elem.classList.remove('rotator__case_active');
}

function addActive(elem) {
    elem.classList.add('rotator__case_active');
}

function changeClassName() {
    let elems = document.querySelectorAll('.rotator__case');

    for (i = 0; i < elems.length; i++) {
        let elem = elems[i];
        let firstElem = elems[0];
        let nextElem;

        if (i === elems.length - 1) {
            nextElem = firstElem;
        } else {
            nextElem = elems[i + 1];
        }

        if (checkActive(elem)) {
            deleteActive(elem);
            addActive(nextElem);
            break
        }
    }
}

setInterval(changeClassName, 1000);



