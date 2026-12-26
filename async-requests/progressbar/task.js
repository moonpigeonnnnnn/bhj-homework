
const url = 'http://localhost:3333/upload'
const progress = document.getElementById('progress');
const formElem = document.getElementById('form');


const getFormData = function () {
    return new FormData(formElem);
}


const newRequest = new XMLHttpRequest();
newRequest.open('POST', url);

newRequest.onerror = () => console.error('Сетевая ошибка');

newRequest.upload.onprogress = function (event) {
    progress.value = event.loaded / event.total;
}

formElem.onsubmit = async (e) => {
    e.preventDefault();

    newRequest.send(getFormData());
}
