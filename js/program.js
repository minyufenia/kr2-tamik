// 1. Запрашиваем файл data/program.json.
fetch("./data/program.json")
  // 2. Превращаем ответ (текст JSON) в JavaScript-объект.
  .then(response => response.json())
  // 3. В файле объект { program: {...}, people: [...] }.
  //    Запись ({ program, people }) сразу достаёт оба поля в отдельные переменные.
  .then(({ program, people }) => {
    // 4. Заполняем раздел о программе. textContent — вставить текст в элемент.
    document.title = program.title; // текст на вкладке браузера
    document.querySelector("#program-title").textContent = program.title;
    document.querySelector("#program-description").textContent = program.description;
    document.querySelector("#program-details").textContent = program.details;
    // href — адрес, куда ведёт ссылка
    document.querySelector("#programUrl").href = program.programUrl;

    // 5. Строим карточки людей: студент, руководитель, менеджер.
    document.querySelector("#people-list").innerHTML = people
      .map(person => `
        <div class="person-card d-flex flex-column m-2 p-2 border rounded bg-body">
          <img class="people align-self-center" src="${person.photo}" alt="${person.alt}">
          <p class="card-text text-secondary mt-2 mb-1">${person.role}</p>
          <h6 class="card-title">${person.name}</h6>
          <p class="card-text">${person.note}</p>
          <a href="mailto:${person.email}">${person.email}</a>
          ${person.role === "Студент программы"
            // 6. Если это студент — ссылки на контрольные 1 и 2,
            ? `<a href="${person.kr1Url}" target="_blank">Контрольная работа 1</a>
               <a href="${person.kr2Url}" target="_blank">Контрольная работа 2</a>`
            // иначе — ссылка на страницу руководителя/менеджера.
            : `<a href="${person.siteUrl}" target="_blank">Страница на сайте</a>`}
        </div>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить данные программы:", error));
