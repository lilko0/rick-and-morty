import {useEffect, useState} from "react";
import axios from 'axios';
import type {Character} from '../types/Character';
import {Link} from 'react-router-dom';


const Home = () => {
    const [character, setCharacter] = useState<Character[]>([]);
    const [search, setSearch] = useState<string>('');

    useEffect(() => {
        axios.get('https://rickandmortyapi.com/api/character/')
            .then((response) => {setCharacter(response.data.results)});
    }, []);

    const filteredCharacters = character.filter((character) => character.name.toLowerCase().includes(search.toLowerCase()));


    return (
        <div>
            <h1>Rick and Morty Characters</h1>
            <input type='text'
                   placeholder='Search Characters'
                   value={search}
                   onChange={(e) => setSearch(e.target.value)} />
            <table>
                <thead>
                <tr>
                    <th>Avatar</th>
                    <th>Name</th>
                    <th>Species</th>
                    <th>Status</th>
                </tr>
                </thead>
                <tbody>
                {filteredCharacters.map((character) => (
                    <tr key={character.id}>
                        <td><img src={character.image} alt={character.name} /></td>
                        <td><Link to={`/profile/${character.id}`}>{character.name}</Link></td>
                        <td>{character.species}</td>
                        <td>{character.status}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    )
};
export default Home;