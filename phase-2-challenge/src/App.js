import { useState, useEffect } from 'react';
import './App.css';
import BreedList from './BreedList';
import BreedImage from './BreedImage';

function App() {
  const [breeds, setBreeds] = useState([]);
  const [selectedBreed, setSelectedBreed] = useState('');
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch('https://dog.ceo/api/breeds/list/all')
      .then(response => response.json())
      .then(data => {
        const breedList = Object.keys(data.message);
        setBreeds(breedList);
      })
      .catch(error => console.error('Error fetching breeds:', error));
  }, []);

  const handleBreedSelect = (breed) => {
    setSelectedBreed(breed);
    fetch(`https://dog.ceo/api/breed/${breed}/images/random/3`)
      .then(response => response.json())
      .then(data => {
        setImages(data.message);
      })
      .catch(error => console.error('Error fetching images:', error));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Dog Breed App</h1>
        <BreedList breeds={breeds} onSelect={handleBreedSelect} />
        {selectedBreed && <BreedImage breed={selectedBreed} images={images} />}
      </header>
    </div>
  );
}

export default App;
