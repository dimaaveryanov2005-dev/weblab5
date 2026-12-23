const byId = id => document.getElementById(id);

// Событие click.
const increase = byId('tap');
let number = 0;
increase.addEventListener('click', function () {
    number += 1;
    byId('total').textContent = number;
});

// Событие input: показываем только подходящие элементы.
byId('search').addEventListener('input', function () {
    const query = this.value.trim().toLocaleLowerCase('ru');
    let visible = 0;
    for (const li of byId('options').children) {
        const match = li.textContent.toLocaleLowerCase('ru').includes(query);
        li.hidden = !match;
        visible += Number(match);
    }
    byId('no-match').hidden = visible > 0;
});

// Создание DOM-элементов товарной карточки.
function createProductCard(title, cost, url) {
    const card = document.createElement('article');
    card.classList.add('product');
    const photo = document.createElement('img');
    photo.setAttribute('src', url);
    photo.setAttribute('alt', title);
    const info = document.createElement('div');
    const name = document.createElement('h3');
    name.textContent = title;
    const price = document.createElement('p');
    price.textContent = 'Стоимость: ' + cost + ' руб.';
    const buy = document.createElement('button');
    buy.type = 'button';
    buy.textContent = 'Купить';
    buy.addEventListener('click', function () {
        alert('Товар «' + title + '» выбран!');
    });
    info.append(name, price, buy);
    card.append(photo, info);
    return card;
}
byId('dynamic').appendChild(createProductCard('Блокнот', 450, 'notebook.png'));

// Список задач и делегирование события удаления.
const tasks = byId('todo-items');
const entry = byId('entry');
function syncHint() {
    byId('no-tasks').hidden = tasks.children.length !== 0;
}
byId('add-form').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!entry.value.trim()) return;
    const item = document.createElement('li');
    const label = document.createElement('span');
    label.textContent = entry.value.trim();
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'delete';
    del.textContent = 'Удалить';
    item.append(label, del);
    tasks.append(item);
    this.reset();
    entry.focus();
    syncHint();
});
tasks.addEventListener('click', function (e) {
    const control = e.target.closest('button.delete');
    if (!control) return;
    control.closest('li').remove();
    syncHint();
});
