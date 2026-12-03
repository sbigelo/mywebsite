import React from 'react';

import { ReviewBox, ReviewName } from './App.styles'

const Reviews = (header, i) => {

    return (
        <>
            <ReviewBox index={i.i}>{header.review}<br></br><ReviewName> - {header.name}</ReviewName></ReviewBox>
        </>
    )


}

export default Reviews