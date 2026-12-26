const url = 'http://localhost:3333/slow-get-courses';

let img = document.getElementById('loader');
let container = document.getElementById('items')

let changeClass = function (el) {
    el.classList.remove('loader_active');
}

let createItemDiv = function () {
    let itemDiv = document.createElement('div');
    itemDiv.className = 'item';
    return itemDiv;
}

let createItemCodeDiv = function (val) {
    let itemCodeDiv = document.createElement('div');
    itemCodeDiv.className = 'item__code';
    itemCodeDiv.textContent = val;
    return itemCodeDiv;
}

let createItemValueDiv = function (val) {
    let itemValueDiv = document.createElement('div');
    itemValueDiv.className = 'item__value';
    itemValueDiv.textContent = val;
    return itemValueDiv;
}

let createItemCurrDiv = function (val = 'руб.') {
    let itemCurrDiv = document.createElement('div');
    itemCurrDiv.className = 'item__currency';
    itemCurrDiv.textContent = val;
    return itemCurrDiv;
}


async function getData() {
    const response = await fetch(url);
    const result = await response.json();
    const valutes = Object.values(result.response.Valute);

    changeClass(img);

    valutes.forEach(item => {
        let newItem = createItemDiv();
        container.append(newItem);

        let charCode = item.CharCode;
        let value = item.Value;

        newItem.append(createItemCodeDiv(charCode));
        newItem.append(createItemValueDiv(value));
        newItem.append(createItemCurrDiv());
    })
}

getData();
