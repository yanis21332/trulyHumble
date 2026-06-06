'use client'

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import styled from "styled-components";

const BestTwoGamesStyle = styled.div`
  width: 340px;
  height: 401px;
  position: relative;
  overflow: hidden;
  background: #ffffff85;
  padding-top: 20px;
  box-shadow: gray 0 1px 5px;

  .title {
    padding-left: 10px;
    color: #494f5c;
    font-weight: bold;
    font-family: sans-serif;
    margin-bottom: 20px;
    text-align: center;
  }

  .gamesContainer {
    width: 100%;
    height: 100%;
    display: flex;
    cursor: pointer;

    .gameCard {
      width: 100%;

      .gameInfo {
        text-align: center;
        color: #494f5c;
        font-weight: bold;
        font-size: 2rem;
        position: relative;
        top: 5px;
      }

      .gameImage {
        img {
          width: 340px;
          height: 215px;
        }
      }
    }
  }

  .arrows {
    position: absolute;
    width: 100%;
    display: flex;
    justify-content: right;
    transform: translateY(-50%);
    z-index: 11;
    top: 45%;

    .rightArrow {
      opacity: ${(props) => (props.ishovered === "true" ? "1" : "0")};
      transition: 0.3s ease-in-out;
      background-color: #0000007a;
      padding: 20px 10px;
      user-select: none;
      cursor: pointer;

      &:hover {
        img {
          opacity: 1;
        }
      }
      img {
        transition: 0.3s ease-in-out;
        opacity: ${(props) => (props.ishovered === "true" ? "0.7" : "0")};
      }
    }
  }
`;

const BestTwoGames = ({ games }) => {
  const router = useRouter();
  const [selectedGames, setSelectedGames] = useState([]);

  const [isHovered, setIsHovered] = useState(false);
  const [direction, setDirection] = useState("");

  useEffect(() => {
    setSelectedGames(games.slice(15, 17));
  }, [games]);

  const handleNext = () => {
    setDirection("next");

    const firstElementDom = document.querySelector(
      ".bestTwoGames .gamesContainer"
    );
    firstElementDom.style.transition = "transform 0.2s ease-in-out";
    firstElementDom.style.transform = "translateX(-340px)";

    setTimeout(() => {
      setSelectedGames((prev) => {
        const newList = [...prev];
        const first = newList.shift(); // enlève le premier
        newList.push(first); // l’ajoute à la fin
        firstElementDom.style.transition = "none";
        firstElementDom.style.transform = "translateX(0px)";
        // firstElementDom.children[8].style.opacity = "0.5";
        // firstElementDom.children[7].style.opacity = "1";
        return newList;
      });
    }, 200);
  };

  return (
    <BestTwoGamesStyle
      ishovered={isHovered.toString()}
      direction={direction}
      onMouseEnter={() => {
        setIsHovered(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
      }}
      className="bestTwoGames"
    >
      <div className="title">
        <h2>TODAY&apos;S SELECTION !</h2>
      </div>
      <div className="gamesContainer">
        {selectedGames.map((game, i) => {
          return (
            <div
              key={i}
              className={`gameCard ${i === 0 ? "showedGameCard" : ""}`}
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
    </BestTwoGamesStyle>
  );
};

export default BestTwoGames;
