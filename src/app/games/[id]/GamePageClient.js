"use client";

import { useGames } from "../../context/GameContext";

import { useEffect, useRef, useState } from "react";
import Header from "../../components/Header";
import Image from "next/image";
import styled from "styled-components";
import axios from "axios";

const GamePageBody = styled.div`
  #torrentButtonDisabled{
    opacity: 0.65;
    cursor: not-allowed;
  }
  .firstPart {
    background: #282c34;
    display: flex;
    flex-direction: column;
    gap: 20px;
    align-items: center;
    width: 100%;
    position: relative;

    .firstSection {
        width: 87%;
        display: flex;
        justify-content: space-between;
        padding-top: 121px;
        max-width: 1176px;
    }

      .leftPart {
        position: relative;

        .gameTitle {
          font-size: 2.55em;
          text-transform: uppercase;
          font-weight: bold;
          color: #a1a7b3;
          font-family: MONOSPACE;
          position: absolute;
          top: -66px;
        }
        .gameIllustrationsContainer {
          width: 741px;
          overflow: hidden;
        }
        .gameIllustrations {
          display: flex;
          position: relative;
          right: 741px;
          width: 741px;
        }
        .selectedPicture {
          width: 741px;
        }
      }
      .rightPart {
        background: #1b1e1b;
        width: 370.5px;
        display: flex;
        flex-direction: column;
        align-items: center;
        height: 100%;
        padding-bottom: 15px;

        .gameImageIllustration {
          width: 370.5px;
        }
        .downloadButtons {
          display: flex;
          flex-direction: column;
          gap: 22px;
          align-items: center;
          margin-top: 40px;

          button {
            outline: none;
            cursor: pointer;
            border: none;
            padding: 7px 9px;
            border-radius: 12px;
            font-weight: bold;
            font-size: 2em;
            color: white;
            width: 80%;
          }
          button:nth-child(1) {
            background: #2dcd2d;
          }
          button:nth-child(2) {
            background: #4e2dcd;
          }
        }
      }
    }
    .secondSection {
      width: 100%;
      display: flex;
      justify-content: center;
      position: relative;
      margin-bottom: 20px;
      max-width: 1351px;

      .gameImagesContainer {
        width: 87%;
        overflow: hidden;

        .gameImages {
          width: 100000px;
          display: flex;
          gap: 12px;
          position: relative;
          right: 237.4px;
          overflow: hidden;
          img {
            width: 225.4px;
          }
          .gameImageBorder {
            border: 6px solid #169fe3;
          }
        }
      }

      .arrows {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        width: 87%;

        .leftArrow {
          position: absolute;
          left: -40px;
        }
        .rightArrow {
          position: absolute;
          right: -40px;
        }
        .leftArrow,
        .rightArrow {
          opacity: 0.7;
          cursor: pointer;
          transform: translateY(-50%);
        }
      }
    }
  }
`;

const BlackFilter = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: #00000048;
  z-index: 11;
  height: 100vh;
`;

const GamePageClient = ({ id }) => {

  const { games, setGames } = useGames();
  const [game, setGame] = useState(games.find((f) => f.id === Number(id)));
  const [gameScreenShots, setGameScreenShots] = useState([]);

  const { isSearching } = useGames();

  useEffect(() => {
    if (
      gameScreenShots.length === 0 &&
      (gameScreenShots.length !== undefined ||
        gameScreenShots.length !== null) &&
      game !== undefined
    ) {
      setGameScreenShots(game.short_screenshots);
    }
  }, [game]);

  if (games === undefined || games === null || games.length === 0) {
    axios
      .get(
        "https://api.rawg.io/api/games?key=66d9759e7f014b1783a6aae99409f328&page_size=40&page=1"
      )
      .then((res) => {
        setGames(res.data.results);
        setGame(res.data.results.find((g) => g.id === Number(id)));

        setFirstLoading(false);
        setSecondLoading(false);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  if (!game) {
    return (
      <div>
        <h1>No Game found !</h1>
      </div>
    );
  }

  console.log(game);
  console.log(games);
  console.log(id);

  const handleNext = () => {
    const firstElementDom = document.querySelector(
      ".secondSection .gameImages"
    );
    firstElementDom.style.transition = "transform 0.2s ease-in-out";
    firstElementDom.style.transform = "translateX(-237.4px)";

    const secondElementDom = document.querySelector(".gameIllustrations");
    secondElementDom.style.transition = "transform 0.2s ease-in-out";
    secondElementDom.style.transform = "translateX(-741.4px)";

    setTimeout(() => {
      setGameScreenShots((prev) => {
        const newList = [...prev];
        const first = newList.shift(); // enlève le premier
        newList.push(first); // l’ajoute à la fin
        firstElementDom.style.transition = "none";
        firstElementDom.style.transform = "translateX(0px)";

        secondElementDom.style.transition = "none";
        secondElementDom.style.transform = "translateX(0px)";

        return newList;
      });
    }, 200);
  };

  const handlePrev = () => {
    const firstElementDom = document.querySelector(
      ".secondSection .gameImages"
    );
    firstElementDom.style.transition = "transform 0.2s ease-in-out";
    firstElementDom.style.transform = "translateX(237.4px)";

    const secondElementDom = document.querySelector(".gameIllustrations");
    secondElementDom.style.transition = "transform 0.2s ease-in-out";
    secondElementDom.style.transform = "translateX(741.4px)";

    setTimeout(() => {
      setGameScreenShots((prev) => {
        const newList = [...prev];
        const last = newList.pop();
        newList.unshift(last);
        firstElementDom.style.transition = "none";
        firstElementDom.style.transform = "translateX(0px)";

        secondElementDom.style.transition = "none";
        secondElementDom.style.transform = "translateX(0px)";
        return newList;
      });
    }, 200);
  };

  const handleClickOnImage = (e) => {
    const element = e.target;
    const parent = element.parentNode;
    const children = Array.from(parent.children);
    const index = children.indexOf(element);

    const firstElementDom = document.querySelector(
      ".secondSection .gameImages"
    );
    const n = -237.4 * index;
    const x = -741 * index;
    firstElementDom.style.transition = "transform 0.3s ease-in-out";
    firstElementDom.style.transform = `translateX(${n}px)`;

    const secondElementDom = document.querySelector(".gameIllustrations");
    secondElementDom.style.transition = "transform 0.3s ease-in-out";
    secondElementDom.style.transform = `translateX(${x}px)`;

    setTimeout(() => {
      setGameScreenShots((prev) => {
        const newList = [...prev];
        const moved = newList.splice(0, index - 1); // enlève les x premiers
        newList.push(...moved);
        firstElementDom.style.transition = "none";
        firstElementDom.style.transform = "translateX(0px)";

        secondElementDom.style.transition = "none";
        secondElementDom.style.transform = "translateX(0px)";

        return newList;
      });
    }, 100);
  };

  return (
    <div className="gamePageContainer">
      <Header />
      <GamePageBody className="gamePageBody">
        {isSearching === true && (
          <BlackFilter id="black_filter"></BlackFilter>
        )}
        <div className="firstPart">
          <div className="firstSection">
            <div className="leftPart">
              <h1 className="gameTitle">{game.name}</h1>
              <div className="gameIllustrationsContainer">
                <div className="gameIllustrations">
                  {gameScreenShots.map((screen, i) => {
                    return (
                      <img
                        className="selectedPicture"
                        alt="game illustration"
                        src={screen.image}
                        key={i}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="rightPart">
              <img
                alt="game illustration"
                src={game.background_image}
                className="gameImageIllustration"
              />
              <div className="downloadButtons">
                <button>DOWNLOAD NOW !</button>
                <button
                  title="feature not yet available"
                  id="torrentButtonDisabled"
                >
                  DOWNLOAD TORRENT !
                </button>
              </div>
            </div>
          </div>
          <div className="secondSection">
            <div className="gameImagesContainer">
              <div className="gameImages">
                {gameScreenShots.map((screen, i) => {
                  return (
                    <img
                      alt="gameImageN"
                      src={screen.image}
                      className={i === 1 ? "gameImageBorder" : ""}
                      key={i}
                      onClick={(e) => handleClickOnImage(e)}
                    />
                  );
                })}
              </div>
            </div>
            <div className="arrows">
              <span className="leftArrow" onClick={handlePrev}>
                <Image
                  alt="search"
                  src="/assets/left-arrow.png"
                  width={30}
                  height={30}
                  className="leftArrowIcon"
                />
              </span>
              <span className="rightArrow" onClick={handleNext}>
                <Image
                  alt="search"
                  src="/assets/right-arrow.png"
                  width={30}
                  height={30}
                  className="rightArrowIcon"
                />
              </span>
            </div>
          </div>
        </div>
      </GamePageBody>
    </div>
  );
};

export default GamePageClient;
