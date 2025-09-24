import React,{useState,useEffect} from 'react';
function DogsApp()
{
    let [dogImage,setDogImage] =useState(null)
    useEffect(() => {
        fetch("http://dog.ceo/api/breeds/image/random").then(response => response.json())
        .then(data => setDogImage(data.message))
    },[])
    return(
        <div>
            {dogImage && <img src={dogImage}alt="Randpm Images of Dogs Breeds"/>}
        </div>
    );
}
export default DogsApp;