// Sam Goldberg
// 12/5/26
// Career Gallery
// Component 1 of 5
// This is the gallery of careers for my website

import { useState } from 'react';
import { careerList } from '../assets/careers';

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const [showNext, setShowNext] = useState(false);

  let hasPrev = index > 0;
  let hasNext = index < careerList.length - 1;

  function handlePrevClick() {
    if (hasPrev) {
      setIndex(index - 1);
    }
  }

  function handleNextClick() {
    if (hasNext) {
      setIndex(index + 1);
    }
  }

  function handleMoreClick() {
    setShowNext(!showNext);
  }

  let careers = careerList[index];
  //This builds a gallery with a previous and next button for viewing the images and descriptions of careers
  return (
    <>
      <div className="Gallery">
        <button onClick={handlePrevClick} disabled={!hasPrev}>
          Previous
        </button>
        <button
          onClick={handleNextClick}
          disabled={!hasNext}
        >Next
        </button>
        <h2>
          <i>{careers.Career} </i>
        </h2>
        <h3>
          ({index + 1} of {careerList.length})
        </h3>
        <button onClick={handleMoreClick}>
          {showNext ? 'Hide' : 'Show'}
          details
        </button>
        {showNext && <p className="descText"><strong>Skills: </strong>{careers.Skills} <strong>Common Tasks: </strong>{careers.Tasks} </p>}
        <div className="imgGallery">
          <img
            src={careers.Url} className="rounded mx-auto d-block"
            alt={careers.Alt}
            style={{ maxWidth: '450px', height: 'auto', display: 'block', marginTop: '12px' }}
          />
        </div>
      </div>
    </>
  );
}

