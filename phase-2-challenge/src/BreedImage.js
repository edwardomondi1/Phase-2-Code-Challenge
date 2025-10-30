import React from 'react';

function BreedImage({ breed, images }) {
  return (
    <div>
      <h2>{breed} Images</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {images.map((image, index) => (
          <img key={index} src={image} alt={`${breed} ${index + 1}`} style={{ width: '200px', margin: '10px' }} />
        ))}
      </div>
    </div>
  );
}

export default BreedImage;
