import { useState, useEffect } from 'react'
import Card from '../components/Card.jsx'
import './Pokedex.css'

function Pokedex() {
    const [pokemons, setPokemons] = useState([]);
    const [limit, setLimit] = useState(24);
    const [offset, setOffset] = useState(0);

    useEffect(() => {
        fetch(`https://pokeapi.co/api/v2/pokemon/?limit=${limit}&offset=${offset}`)
            .then(res => res.json())
            .then(data => {
                const requests = data.results.map(p => fetch(p.url).then(r => r.json()))
                return Promise.all(requests)
            }
            )
            .then(fullData => setPokemons(fullData))
    }, [offset, limit])

    return (
        <div className="pokemons-component-wrapper">
            <div className="pokemons-container">
                {pokemons.map((pokemon, i) => { return <Card key={i} pokemon={pokemon} /> })}
            </div>
            <div className="pagination">
                <button onClick={() => setOffset(o => Math.max(0, o - limit))} disabled={offset === 0}>
                    ← Previous
                </button>
                <span>Page {offset / limit + 1}</span>
                <button onClick={() => setOffset(o => o + limit)}>
                    Next →
                </button>
            </div>
        </div>
    )
}

export default Pokedex
