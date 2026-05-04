import {useParams, useNavigate} from 'react-router-dom';
import {useEffect, useState} from "react";
import type {Character} from "../types/Character.ts";
import axios from "axios";




const Profile = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const [character, setCharacter] = useState<Character>();

    useEffect(() => {
        axios.get(`https://rickandmortyapi.com/api/character/${id}`)
            .then((response) => {setCharacter(response.data)});
    }, [id]);

    if (!character) {
        return <div>Loading</div>
    }

    return (
        <div>
            <button onClick={() => navigate(-1)}>Back</button>
            <div>
                <h1>{character.name}</h1>
                <img src={character.image} alt={character.name} />
                <p>Status: {character.status}</p>
                <p>Species: {character.species}</p>
                <p>Type: {character.type}</p>
                <p>Gender: {character.gender}</p>
                <p>Origin: {character.origin.name}</p>
                <p>Location: {character.location.name}</p>
                <p>Episode: {character.episode}</p>
                <p>Created: {character.created}</p>
            </div>
        </div>
    )
};
export default Profile;