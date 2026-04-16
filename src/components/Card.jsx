import "./Card.css"
import { useState, useEffect } from "react"

function Card({ pokemon }) {
    const [isFlipped, setIsFlipped] = useState('');

    useEffect(() => {
        setIsFlipped('');
    }, [pokemon.name])

    return (
        <div className={`scene ${isFlipped ? 'flipped' : ''}`} onClick={() => setIsFlipped(f => !f)}>
            <div className="card-inner">
                <div className="card-face card-front">
                    <img className="pokemon-sprite" src={pokemon.sprites.front_default} />
                    <div className="pokemon-name">{pokemon.name}</div>
                </div>
                <div className="card-face card-back">
                    <div>Name: {pokemon.name}</div>
                    <div>Types: {pokemon.types.map((type) => {
                        return type.type.name + ' '
                    })}
                    </div>
                    {pokemon.stats.map((stat) => {
                        return <div>{stat.stat.name}: {stat.base_stat}</div>
                    })}
                    <div></div>
                </div>
            </div>
        </div>
    )
}

export default Card
