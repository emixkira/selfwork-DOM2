let titleInput = document.getElementById("titleInput");

let paragraphInput = document.getElementById("paragraphInput");

let createBtn = document.getElementById("createBtn");

let articlesContainer = document.getElementById("articlesContainer");


console.log(titleInput);

console.log(paragraphInput);

console.log(createBtn);

console.log(articlesContainer);


createBtn.addEventListener("click", function () {

    let titolo = titleInput.value;

    let paragrafo = paragraphInput.value;


    console.log(titolo);

    console.log(paragrafo);


    let articolo = document.createElement("article");

    let titoloArticolo = document.createElement("h2");

    let paragrafoArticolo = document.createElement("p");


    titoloArticolo.textContent = titolo;

    paragrafoArticolo.textContent = paragrafo;


    articolo.appendChild(titoloArticolo);

    articolo.appendChild(paragrafoArticolo);


    articlesContainer.appendChild(articolo);


    titleInput.value = "";

    paragraphInput.value = "";

});