import React from 'react';

import { ReviewBox, ReviewName, ReviewTitle } from './App.styles';

const Reviews = ({ review, name }) => {
  return (
    <ReviewBox>
      <ReviewTitle>{review}</ReviewTitle>
      <br />
      <ReviewName> - {name}</ReviewName>
    </ReviewBox>
  );
};

export default Reviews;