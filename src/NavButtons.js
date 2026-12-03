import React from 'react';
import { AboutButton, ButtonsContainer, } from './App.styles'


const NavButtons = ({
    header,
    handleClick,
    i,
    selectedBox,
}) => {

    const manageClick = () => {
        handleClick(i)
    }

    return (
        <ButtonsContainer clicked={selectedBox} index={i}>
        <AboutButton onClick={manageClick} >{header}</AboutButton>
        </ButtonsContainer>
    )
}

export default NavButtons;