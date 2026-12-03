import styled from 'styled-components';
import img from './LawnMowing.jpg'

export const Container = styled.div`
    width: 100%;
    background: silver;
    background-image: url(${img});
    background-repeat: no-repeat;
    height: 50rem;
    background-size: cover;
`;

export const Title = styled.h1`
    font-size: 25px;
    color: forestgreen;
    margin: 10px;
`;

export const NavBarContainer = styled.div`
    width: 100%;
    display: flex;
    justify-content: space-between;
    position: fixed;
    background: white;
    height: 50px;
    z-index: 2;
`;

export const AboutButton = styled.div`
    // color: ${props => props.clickedOnButton ? 'green' : 'yellow' };
    
    border-radius: 50%;
    border: 7px solid black;
    color: white;
    background: black;
    align-content: center;
    align-self: center;
    &:hover {
    cursor: pointer;
    }
`;

export const ButtonsContainer = styled.div`
    display: flex;
    div {
        outline: ${(props) => 
    props.clicked === props.index 
        ? '3px solid white'
        : '1px solid black'
    };
    }
`;

export const TitleContainer = styled.div``;

export const ContentContainer = styled.div`
    padding-top: 300px;
    position: relative;
`;

export const NavWrap = styled.div`
    gap: 30px;
    align-self:  center;
    display: flex;
    position: relative;
    margin-right: 15px;
`;

export const ReviewsContainer = styled.div`
    // display: flex;
    // justify-content: space-evenly;
    background-color: #efeadf;
`;

export const ReviewBox = styled.div`
    border: 2px solid grey;
    background: white;
    border-radius: 11%;
    padding: 10px;
    width: 220px;
    margin: 0 0 200px 0;
`;

export const ReviewsTitle = styled.h1`
    font-size: 20px;
    display: flex;
    justify-content: center;
    margin-top: 0;
    padding: 50px 0 50px 0;
`;

export const ReviewsWrap = styled.div`
    display: flex;
    justify-content: space-evenly;
`;

export const ReviewName = styled.p`
    color: #898989;
    font-weight: 600;
`;

export const QuoteHeader = styled.h1`
    color: white;
`;