import { useEffect, useState } from 'react'
import './App.css'

const STORAGE_KEY = 'recipe-box-state'

const starterRecipes = [
  {
    id: 1,
    title: 'Lemon Rice',
    category: 'Lunch',
    tags: 'quick, rice',
    isFavorite: true,
  },
  {
    id: 2,
    title: 'Masala Omelette',
    category: 'Breakfast',
    tags: 'protein, spicy',
    isFavorite: false,
  },
  {
    id: 3,
    title: 'normal omelette',
    category: 'diner',
    tags: 'protein salty',
    isFavorite: false,
  },
]

const emptyForm = {
  title: '',
  category: 'Breakfast',
  tags: '',
}

const defaultState = {
  recipes: starterRecipes,
  form: emptyForm,
  filters: {
    search: '',
    category: 'All',
    showFavoritesOnly: false,
  },
  hasStarted: false,
}

function loadSavedState() {
  const savedState = localStorage.getItem(STORAGE_KEY)

  if (!savedState) {
    return defaultState
  }

  return JSON.parse(savedState)
}

function App() {
  const [recipeBox, setRecipeBox] = useState(loadSavedState)

  useEffect(() => {
    // console.log(1234)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipeBox))
  }, [])

  const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert']

  const filteredRecipes = recipeBox.recipes.filter((recipe) => {
    const searchText = recipeBox.filters.search.toLowerCase()
    const matchesSearch =
      recipe.title.toLowerCase().includes(searchText) ||
      recipe.tags.toLowerCase().includes(searchText)
    const matchesCategory =
      recipeBox.filters.category === 'All' ||
      recipe.category === recipeBox.filters.category
    const matchesFavorite =
      !recipeBox.filters.showFavoritesOnly || recipe.isFavorite

    return matchesSearch && matchesCategory && matchesFavorite
  })

  function updateForm(field, value) {
    setRecipeBox({
      ...recipeBox,
      form: {
        ...recipeBox.form,
        [field]: value,
      },
      hasStarted: true,
    })
  }

  function updateFilter(field, value) {
    setRecipeBox({
      ...recipeBox,
      filters: {
        ...recipeBox.filters,
        [field]: value,
      },
    })
  }

  function handleAddRecipe(event) {
    event.preventDefault()

    if (recipeBox.form.title.trim() === '') {
      return
    }

    const newRecipe = {
      id: Date.now(),
      title: recipeBox.form.title.trim(),
      category: recipeBox.form.category,
      tags: recipeBox.form.tags.trim(),
      isFavorite: false,
    }

    setRecipeBox({
      ...recipeBox,
      recipes: [newRecipe, ...recipeBox.recipes],
      form: emptyForm,
      hasStarted: true,
    })
  }
  function deleteRecipe(id) {
  setRecipeBox({
    ...recipeBox,
    recipes: recipeBox.recipes.filter((recipe) => recipe.id !== id),
  })
}
  function toggleFavorite(id) {
    setRecipeBox({
      ...recipeBox,
      recipes: recipeBox.recipes.map((recipe) => {
        if (recipe.id === id) {
          return {
            ...recipe,
            isFavorite: !recipe.isFavorite,
          }
        }

        return recipe
      }),
    })
  }

  function resetRecipeBox() {
    setRecipeBox(defaultState)
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Week 2 Days 9-10</p>
          <h1>Recipe Box</h1>
          <p className="intro">
            Add recipes, filter by category, mark favorites, and keep your work
            after refresh.
          </p>
        </div>
        <button className="reset-button" type="button" onClick={resetRecipeBox}>
          Reset
        </button>
      </header>

      {!recipeBox.hasStarted && (
        <section className="first-use">
          <strong>First use:</strong> try adding one recipe, then refresh the
          browser. The recipe should stay because it is saved in localStorage.
        </section>
      )}

      <section className="workspace">
        <form className="recipe-form" onSubmit={handleAddRecipe}>
          <h2>Add Recipe</h2>

          <label>
            Recipe name
            <input
              type="text"
              value={recipeBox.form.title}
              onChange={(event) => updateForm('title', event.target.value)}
              placeholder="Example: Tomato pasta"
            />
          </label>

          <label>
            Category
            <select
              value={recipeBox.form.category}
              onChange={(event) => updateForm('category', event.target.value)}
            >
              {categories
                .filter((category) => category !== 'All')
                .map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
            </select>
          </label>

          <label>
            Tags
            <input
              type="text"
              value={recipeBox.form.tags}
              onChange={(event) => updateForm('tags', event.target.value)}
              placeholder="quick, spicy, rice"
            />
          </label>

          <button type="submit">Add recipe</button>
        </form>

        <section className="recipe-panel">
          <div className="filters">
            <input
              type="search"
              value={recipeBox.filters.search}
              onChange={(event) => updateFilter('search', event.target.value)}
              placeholder="Search by name or tag"
            />

            <select
              value={recipeBox.filters.category}
              onChange={(event) => updateFilter('category', event.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <label className="favorite-filter">
              <input
                type="checkbox"
                checked={recipeBox.filters.showFavoritesOnly}
                onChange={(event) =>
                  updateFilter('showFavoritesOnly', event.target.checked)
                }
              />
              Favorites only
            </label>
          </div>

          <div className="summary">
            Showing {filteredRecipes.length} of {recipeBox.recipes.length}{' '}
            recipes
          </div>

          <div className="recipe-list">
            {filteredRecipes.length === 0 && (
              <p className="empty-state">No recipes match this filter yet.</p>
            )}

            {filteredRecipes.map((recipe) => (
              <article className="recipe-card" key={recipe.id}>
                <div>
                  <h3>{recipe.title}</h3>
                  <p>{recipe.category}</p>
                  <small>{recipe.tags || 'No tags yet'}</small>
                </div>

               <div className="card-actions">
  <button
    type="button"
    className={recipe.isFavorite ? 'active' : ''}
    onClick={() => toggleFavorite(recipe.id)}
  >
    {recipe.isFavorite ? 'Unfavorite' : 'Favorite'}
  </button>

  <button type="button" onClick={() => deleteRecipe(recipe.id)}>
    Delete
  </button>
</div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  )
}

export default App
