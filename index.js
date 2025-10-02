// Получаем доступ к html элементам, с которыми нужно работать
const CAT_FACT_CARD = document.querySelector(".cat-facts-card");
const CAT_FACTS_CONTAINER = document.querySelector(".cat-facts");
const GET_CAT_FACT_BUTTON = document.querySelector(".get-cat-fact");

// Кладем в переменную URL сервера, на который планируем отправлять GET запрос
const CAT_FACT_URL = "https://catfact.ninja/fact";

// Обработка промиса с помощью then, catch - так мы писать не будем, мы будем использовать async/await в будущем
// Этот код только для примера
// CAT_FACT_CARD.addEventListener("submit", (event) => {
//   event.preventDefault();
//   GET_CAT_FACT_BUTTON.disabled = true;

//   const response = fetch(CAT_FACT_URL);

//   response.then((result) => {
//     const data = result.json();

//     if (result.ok) {
//       data.then((catFact) => {
//         // тут пишем логику по работе с данными о котах который нам присылает сервер
//       });
//     } else {
//       // тут обрабатываем ошибку
//     }
//   });
// });

CAT_FACT_CARD.addEventListener("submit", async (event) => {
  event.preventDefault();
  GET_CAT_FACT_BUTTON.disabled = true;

  // По умолчанию fetch использует метод GET, соответственно его явно прописывать не нужно, Нужно только если вам нужны остальные методы
  //   fetch(CAT_FACT_URL, {
  //     method: "GET",
  //   });
  // });

  const response = await fetch(CAT_FACT_URL);

  // Метод json() возвращает Promise и преобразует JSON в JS обьект, чтобы достать дынные из тела ответа используем await
  // В итоге в result в нашем случае у нас будет лежать ответ от сервера в виде JS обьекта
  const result = await response.json();

  console.log(result);

  if (response.ok) {
    // Тут пишем логику, когда promise возвращает нормальные данные и имеет статус fullfiled

    // ШАГ 1: Создаем элементы
    // const FACT = document.createElement("div");
    // FACT.style.width = "100px";
    // FACT.style.backgroundColor = "gray";
    // FACT.style.color = "white";
    const FACT = document.createElement("li");

    // ШАГ 2: Наполняем элементы контентом
    FACT.textContent = result.fact;

    // ШАГ 3: Отображаем элемент в DOM
    CAT_FACTS_CONTAINER.append(FACT);
    GET_CAT_FACT_BUTTON.disabled = false;
  } else {
    // Тут пишем логику, когда promise возвращает ошибку и имеет статус rejected
    alert(result.message);
    GET_CAT_FACT_BUTTON.disabled = false;
  }
});

////////////////////////////////////////////////////////////////////////////
// Блок try catch finally
// Проблема fetch в том что он не пробрасывает ошибки в catch и соответственно не вызывает блок catch
// Чтобы нам вызвать блок catch нужно все равно использовать response.ok
// response.ok === true, если диапозон статусов 200-299, елси нет, тогда response.ok === false
// !!!!!! Поэтому с fetch блок try catch finally мы с вами использовать не будем
// try {
//   // Логика по обработке успешно пришедших данных
// } catch (error) {
//   // Логика по обработке ошибок
// } finally {
//   // То что должно выполняться всегда: например рздизейбдить кнопку
// }
