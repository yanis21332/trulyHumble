'use client'

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import styled from "styled-components";

const GameDefilatorStyle = styled.div`
  box-shadow: gray 0 1px 5px;
  position: relative;
  max-height: 421.63px;
  width: 760px;
  overflow: hidden;

  .scaleAnimationNext {
    transform: translateX(-618px):
  }

  &:hover {
    cursor: pointer;
  }

  
  
  .gamesContainer {
    width: 760px;

    display: flex;
    justify-content: center;
    max-height: 421.63px;
    background: white;
  }

  .showedGameCard{
    border-left: 2px solid white;
    border-right: 2px solid white;
    z-index: 10;
    transition: 0.3s ease-in-out;
    opacity: 1 !important;

    .gameInfo h2{
        opacity: 1 !important;
    }
  }
  .gameCard {
    display: flex;
    background-color: black;
    opacity: 0.5;
    flex-direction: column;
    transition: 0.3s ease-in-out;

    .gameImage {
      width: 618px;
      min-height: 365px;
      max-height: 365px;
         transition: 0.3s ease-in-out;
      img {
        width: 100%;
        height: 100%;
        min-height: 365px;
        max-height: 365px;
      }
    }
    .gameInfo {
      display: flex;
      
      width: 100%;
      height: 70px;
      background-color: white;
      color: #494f5c;
      align-items: center;
      padding: 0 10px;

      h2 {
        font-size: 2rem;
        font-weight: bold;
        font-family: "Poppins";
        opacity: 0;
        letter-spacing: 1px;
      }
    }
  }

  .arrows {
    position: absolute;
    width: 100%;
    display: flex;
    justify-content: space-between;
    transform: translateY(-50%);
    z-index: 11;
    top: 45%;

    .leftArrow,
    .rightArrow {
      opacity: ${(props) => (props.ishovered === "true" ? "1" : "0")};
      transition: 0.3s ease-in-out;
      background-color: #0000007a;
      padding: 20px 10px;
      user-select: none;

      &:hover {
        img {
          opacity: 1;
        }
      }
      img {
        transition: 0.15s ease-in-out;
        opacity: ${(props) => (props.ishovered === "true" ? "0.7" : "0")};
      }
    }
  }
`;

const GameDefilator = ({ games }) => {
  const router = useRouter();

  const [selectedGames, setSelectedGames] = useState([]);

  const [isHovered, setIsHovered] = useState(false);
  const [direction, setDirection] = useState("");

  useEffect(() => {
    setSelectedGames(games.slice(0, 15));
  }, [games]);

  const handleNext = () => {
    setDirection("next");

    const firstElementDom = document.querySelector(".gamesContainer");
    firstElementDom.style.transition = "transform 0.2s ease-in-out";
    firstElementDom.style.transform = "translateX(-618px)";
    firstElementDom.children[8].style.opacity = "1";
    firstElementDom.children[7].style.opacity = "0.5";

    setTimeout(() => {
      setSelectedGames((prev) => {
        const newList = [...prev];
        const first = newList.shift(); // enlève le premier
        newList.push(first); // l’ajoute à la fin
        firstElementDom.style.transition = "none";
        firstElementDom.style.transform = "translateX(0px)";
        firstElementDom.children[8].style.opacity = "0.5";
        firstElementDom.children[7].style.opacity = "1";
        return newList;
      });
    }, 200);
  };

  // clique sur la flèche de gauche
  const handlePrev = () => {
    setDirection("prev");
    const firstElementDom = document.querySelector(".gamesContainer");
    firstElementDom.style.transition = "transform 0.2s ease-in-out";
    firstElementDom.style.transform = "translateX(618px)";

    setTimeout(() => {
      setSelectedGames((prev) => {
        const newList = [...prev];
        const last = newList.pop(); // enlève le dernier
        newList.unshift(last); // l’ajoute au début
        firstElementDom.style.transition = "none";
        firstElementDom.style.transform = "translateX(0px)";
        return newList;
      });
    }, 200);
  };

  return (
    <GameDefilatorStyle
      ishovered={isHovered.toString()}
      direction={direction}
      onMouseEnter={() => {
        setIsHovered(true);
      }}
  
      onMouseLeave={() => {
        setIsHovered(false);
      }}
      className="gameDefilator"
    >
      <div
        onTransitionEnd={() => setDirection(null)}
        className="gamesContainer"
      >
        {selectedGames.map((game, i) => {
          return (
            <div
              key={i}
              className={`gameCard ${i === 7 ? "showedGameCard" : ""}`}
              onClick={() => router.push(`/games/${game.id}`)}
              
            >
              <div className="gameImage">
                <img alt="game" src={game.background_image} />
              </div>
              <div className="gameInfo">
                <h2>{game.name}</h2>
              </div>
            </div>
          );
        })}
      </div>
      <div className="arrows">
        <span className="leftArrow" onClick={handlePrev}>
          <Image
            alt="search"
            src="/assets/left-arrow.png"
            width={24}
            height={24}
            className="leftArrowIcon"
          />
        </span>
        <span className="rightArrow" onClick={handleNext}>
          <Image
            alt="search"
            src="/assets/right-arrow.png"
            width={24}
            height={24}
            className="rightArrowIcon"
          />
        </span>
      </div>
    </GameDefilatorStyle>
  );
};

export default GameDefilator;
