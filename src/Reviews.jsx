import React from 'react';

import { ReviewBox, ReviewName } from './App.styles';

const Reviews = ({ review, name }) => {
  return (
    <ReviewBox>
      {review}
      <br />
      <ReviewName> - {name}</ReviewName>
    </ReviewBox>
  );
};

export default Reviews;