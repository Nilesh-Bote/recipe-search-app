const searchBox = document.querySelector('.searchBox');
const searchBtn = document.querySelector('.searchBtn');
const recipeContainer = document.querySelector('.recipe-container');
const recipedetailscontent = document.querySelector('.recipe-details-content');
const recipeClosebtn = document.querySelector('.recipe-close-btn');

// Function to get recipes
const fetchRecipes = async (query) => { 
     recipeContainer.innerHTML = "<h2>Fetching Recipes...</h2>";
    const data = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
    const response = await data.json();

    // Clear old recipes
    recipeContainer.innerHTML = "";

    // Safety check
    if (!response.meals) {
        recipeContainer.innerHTML = "<h3>No recipes found</h3>";
        return;
    }

    response.meals.forEach(meal => {
        const recipeDiv = document.createElement('div');
        recipeDiv.classList.add('recipe');

        recipeDiv.innerHTML = `
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <h3>${meal.strMeal}</h3>
            <p><span>${meal.strArea}</span> Dish</p>
            <p>Belong To <span>${meal.strCategory }</span> Category</p>
        `;
        
        const button = document.createElement('button');
        button.textContent = "View Recipe";
        recipeDiv.appendChild(button)

        // Adding Event listener to rercipe button
        button.addEventListener('click',()=>{
            openRecipePopup(meal);
        });
        // 🔥 THIS LINE WAS MISSING
        recipeContainer.appendChild(recipeDiv);
    });
};

const fetchIngredients=(meal)=>{
    let indredientsList ="";
    for(let i=1;i<=20;i++){
        const indredient = meal [`strIngredient${i}`];
        if(indredient){
            const measure = meal[`strMeasure${i}`];
            indredientsList +=`<li>${measure} ${indredient}</li>`
        }
        else{
            break;
        }
    }
    return indredientsList;

}



const openRecipePopup = (meal) => {
    recipedetailscontent.innerHTML = `
        <h2 class="recipeName">${meal.strMeal}</h2>
        <h3>Ingredients:</h3>
        <ul class="IngredientList">${fetchIngredients(meal)}</ul>
        <div class="recipeInstructions">
            <h3>Instructions:</h3>
            <p >${meal.strInstructions}</p>
        </div>
    `;

    recipedetailscontent.parentElement.style.display = "block";
};

recipeClosebtn.addEventListener('click',()=>{
    recipedetailscontent.parentElement.style.display="none";
});


searchBtn.addEventListener('click', (e) => {
    e.preventDefault(); // ⛔ stops form reload
    const searchInput = searchBox.value.trim();
    fetchRecipes(searchInput);

   // console.log("Button Click");
});
