import { useEffect, useState } from 'react'
import './App.css'

const ListaKomponens = ({ itemss }) => {
  const items = Object.values(itemss || {});
  return (
    <div className="cards-grid">
      {items.map((el, index) => (
        <div className="card" key={el.id ?? index}>
          <img src={el.image_url} className="card-img-top" alt={el.name} />
          <div className="card-body">
            <h5 className="card-title">{el.name}</h5>
          </div>
        </div>
      ))}
    </div>
  );
};

export const App = () => {
  const [adat, setAdat] = useState({});

  useEffect(() => {
    fetch('https://pizza.sulla.hu/pizza').then((res) => (res.ok? res.json() : [])).then((tartalom) => setAdat(tartalom));
  }, [])

  return (
    <div className="app-wrap">
      <div className="container">
        <h1 className="app-title">Pizzák</h1>
        <div className="row m-5 p-5 border app-panel">
          <ListaKomponens itemss={adat} />
        </div>
      </div>
    </div>
  )
}

export default App;
