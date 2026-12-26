const url = 'http://localhost:3333/poll'


let getTitle = function (obj) {
    return obj.title;
}

let getValues = function (obj) {
    return obj.answers;
}

let addButton = function (el, val) {
    let newButton = document.createElement('button');
    newButton.className = 'poll__answer'
    newButton.textContent = val;
    newButton.addEventListener('click', () => alert('Спасибо, ваш голос засчитан!'))

    el.append(newButton);
}

async function getData() {
    const response = await fetch(url);
    const result = await response.json();
    const data = result.data;

    let pollTitle = document.querySelector('.poll__title');
    let pollAnswers = document.querySelector('.poll__answers');

    pollTitle.textContent = getTitle(data);

    let answersForButton = getValues(data);
    answersForButton.forEach(item => {
        addButton(pollAnswers, item)

    })

}

getData();


