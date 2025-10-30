import React from 'react';

function BreedList({ breeds, onSelect }) {
  return (
    <div>
      <h2>Select a Dog Breed</h2>
      <select onChange={(e) => onSelect(e.target.value)}>
        <option value="">Choose a breed</option>
        {breeds.map(breed => (
          <option key={breed} value={breed}>{breed}</option>
        ))}
      </select>
    </div>
  );
}

export default BreedList;
