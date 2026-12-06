// 1. fetch() — отправляем запрос за файлом data/album.json.
fetch("./data/album.json")
  // 2. Ответ сервера приходит как текст. response.json() превращает
  //    текст JSON в JavaScript-массив объектов.
  .then(response => response.json())
  // 3. data — это массив фотографий из файла (8 объектов).
  .then(data => {
    // Для проверки: массив можно увидеть в консоли браузера (F12 → Console).
    console.log(data);

    // 4. Находим на странице album.html пустой список <ul id="node_for_insert">
    //    и записываем в его innerHTML готовый HTML-код карточек.
    document.querySelector("#node_for_insert").innerHTML = data
      // 5. map() проходит по каждой фотографии (photo) и превращает её в HTML-строку.
      //    ${photo.title} подставляет значение поля title из JSON и т.д.
      .map(photo => `
        <li class="photo-card d-flex flex-column m-2 p-2 border rounded bg-body">
          <img class="align-self-center mb-2" src="${photo.img}" alt="${photo.title}">
          <h6 class="card-subtitle mt-0">${photo.id}. ${photo.title}</h6>
          <p class="card-text">${photo.description}</p>
        </li>
      `)
      // 6. join("") склеивает массив строк в одну строку без запятых.
      .join("");
  })
  // 7. Если файл не загрузился — выводим ошибку в консоль.
  .catch(error => console.error("Не удалось загрузить фотоальбом:", error));
