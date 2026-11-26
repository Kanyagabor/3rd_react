import './App.css'

function App() {

  const recept =     {      id: 1,      name: "Gulyásleves",      
    author: "Nagyapa",      prepTime: 90,      difficulty: "közepes",      
    isVegetarian: false,      ingredients: ["marhahús", "burgonya", "sárgarépa", "hagyma", "paprika"],    }

  return (
    <>
    <header>
      <h2>
        {recept.name}
      </h2>
    </header>
    <main>
      <p>{recept.author}</p>
      <p>elkészítési idő{recept.prepTime} perc</p>
      <p>{recept.difficulty}</p>
      <p>hozzávalok</p>
      <ul>
          {recept.ingredients.map((hozzavalo, index) =>{
            return( <li key={index}> {hozzavalo}</li>)
          })}
      </ul>
    </main>
    </>
  )
}

export default App
