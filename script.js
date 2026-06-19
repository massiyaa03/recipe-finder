const mealInput =
document.getElementById("mealInput");

mealInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        searchMeal();
    }

});

async function searchMeal(){

    const keyword =
    mealInput.value.trim();

    const result =
    document.getElementById("result");

    if(keyword === ""){

        result.innerHTML =
        '<p class="error">Masukkan nama makanan.</p>';

        return;
    }

    result.innerHTML =
    "<p>Sedang mencari resep...</p>";

    try{

        const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${keyword}`
        );

        const data = await response.json();

        if(!data.meals){

            result.innerHTML =
            '<p class="error">Makanan tidak ditemukan.</p>';

            return;
        }

        let html =
        '<div class="meal-grid">';

        data.meals.forEach(food => {

            html += `

            <div class="meal-card">

                <img
                src="${food.strMealThumb}"
                alt="${food.strMeal}">

                <div class="meal-content">

                    <h3>${food.strMeal}</h3>

                    <p>
                    <strong>Kategori:</strong>
                    ${food.strCategory}
                    </p>

                    <p>
                    <strong>Asal:</strong>
                    ${food.strArea}
                    </p>

                    <button
                    onclick="showRecipe('${food.idMeal}')">

                    Lihat Resep

                    </button>

                </div>

            </div>
            `;
        });

        html += "</div>";

        result.innerHTML = html;

    }
    catch(error){

        result.innerHTML =
        '<p class="error">Terjadi kesalahan.</p>';

        console.log(error);
    }
}

async function showRecipe(id){

    const response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );

    const data = await response.json();

    const meal = data.meals[0];

    const recipeDetail =
    document.getElementById("recipeDetail");

    recipeDetail.innerHTML = `

        <img
        src="${meal.strMealThumb}"
        class="recipe-image">

        <h2 class="recipe-title">
        ${meal.strMeal}
        </h2>

        <div class="recipe-info">

            <p>
            <strong>Kategori:</strong>
            ${meal.strCategory}
            </p>

            <p>
            <strong>Asal:</strong>
            ${meal.strArea}
            </p>

        </div>

        <div class="recipe-text">

            ${meal.strInstructions}

        </div>

        <a
        href="${meal.strYoutube}"
        target="_blank"
        class="youtube-btn">

        ▶ Lihat Video Tutorial

        </a>

    `;

    document.getElementById(
    "recipeModal"
    ).style.display = "block";
}

document.querySelector(".close")
.addEventListener("click", () => {

    document.getElementById(
    "recipeModal"
    ).style.display = "none";

});

window.onclick = function(event){

    const modal =
    document.getElementById("recipeModal");

    if(event.target === modal){

        modal.style.display = "none";
    }

}