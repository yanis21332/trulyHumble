"use client";

import Image from "next/image";
import Header from "./components/Header";
import GameDefilator from "./components/GameDefilator";
import BestTwoGames from "./components/BestTwoGames";
import styled from "styled-components";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import MiniGameCard from "./components/MiniGameCard";

import { useGames } from "./context/GameContext";

const MainContentStyle = styled.div`
  width: 100%;
  background-color: #e4e7ed;
  min-height: calc(100vh - 71px);

  .mainContentContainer {
    width: 85%;
    margin: auto;
    padding: 20px 0;
    display: flex;
    flex-direction: column;
    gap: 20px;

    .bestOnes {
      display: flex;
      gap: 65px;
    }
  }

  .allGames {
    .titleOfAllGames {
      text-transform: uppercase;
      font-weight: bold;
      font-size: 1.66rem;
      font-family: monospace;
      letter-spacing: 1px;
      color: #494f5c;
    }
    .games {
      margin-top: 10px;

      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }
  }
`;

const NextPageZone = styled.div`
  margin-top: 36px;
  display: flex;
  justify-content: space-between;

  p {
    color: #151e23;
    font-size: 1.7rem;
    opacity: 0.9;
    font-family: MONOSPACE;
  }

  .loadingButtonContainer {
    background: #151e239f !important;
    cursor: no-drop;
  }
  .buttonContainer {
    background: #151e23;
    border-radius: 8px;
    box-shadow: gray 0 1px 5px;
    padding: 6px 7px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;

    &:hover {
      box-shadow: gray 0 2px 10px;
    }

    button {
      outline: none;
      border: none;
      display: flex;
      align-items: center;
      cursor: pointer;
      gap: 20px;
      background: transparent;
      font-size: 1.5rem;
      font-weight: bold;
      color: #a8aebb;
      opacity: 0.9;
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

const Home = () => {
  const [pageN, setPageN] = useState(1);
  const { games, setGames } = useGames();
  const [showedGames, setShowedGames] = useState([]);
  const [maxPageN, setMaxPageN] = useState(1);

  const [firstLoading, setFirstLoading] = useState(false);
  const [secondLoading, setSecondLoading] = useState(false);


  useEffect(() => {
    setFirstLoading(true);
    setSecondLoading(true);
    axios
      .get(
        `https://api.rawg.io/api/games?key=${process.env.NEXT_PUBLIC_RAWG_API_KEY}&page_size=40&page=1`
      )
      .then((res) => {
        setGames(res.data.results);
        setShowedGames(res.data.results);

        setFirstLoading(false);
        setSecondLoading(false);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  useEffect(() => {
    window.scrollTo({
      top: 60, // 60px depuis le haut
      behavior: "smooth",
    });
  }, [secondLoading]);
  const nextHandleClick = () => {
    setSecondLoading(true);

    if (maxPageN <= pageN + 1) {
      axios
        .get(
          `https://api.rawg.io/api/games?key=66d9759e7f014b1783a6aae99409f328&page_size=40&page=${
            pageN + 1
          }`
        )
        .then((res) => {
          setGames((prev) => {
            return [...prev, ...res.data.results];
          });
          setShowedGames((prev) => {
            const newList = [...games, ...res.data.results];
            setPageN(pageN + 1);
            setMaxPageN(maxPageN + 1);
            return newList;
          });
          setSecondLoading(false);
        })
        .catch((err) => {
          console.log(err);
          setSecondLoading(false);
        });
    } else {
      setPageN(pageN + 1);
      setSecondLoading(false);
    }
  };
  const prevHandleClick = () => {
    window.scrollTo(0, 60);
    setPageN(pageN - 1);
  };

  const {isSearching} = useGames();
  return (
    <div className="containerOfAll">
      <Header/>
      <MainContentStyle className="mainContent">
        {isSearching === true && <BlackFilter id="black_filter"></BlackFilter>}
        <div className="mainContentContainer">
          <div className="bestOnes">
            {firstLoading === true ? (
              <div className="lds-ring">
                <div></div>
                <div></div>
                <div></div>
                <div></div>
              </div>
            ) : (
              <>
                <GameDefilator games={games} />
                <BestTwoGames games={games} />
              </>
            )}
          </div>
          <div className="allGames">
            <h2 className="titleOfAllGames">FEATURED DEALS</h2>
            <div className="games">
              {secondLoading === true ? (
                <div className="lds-ring">
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                </div>
              ) : (
                showedGames
                  .slice(
                    pageN === 1 ? 0 : (pageN - 1) * 40,
                    pageN === 1 ? 40 : pageN * 40
                  )
                  .map((game, i) => {
                    return <MiniGameCard key={i} game={game} />;
                  })
              )}
            </div>
            {secondLoading !== true && (
              <NextPageZone className="nextPageZone">
                {pageN > 1 && (
                  <div
                    className={`buttonContainer ${
                      secondLoading === true && "loadingButtonContainer"
                    }`}
                  >
                    <button
                      onClick={() =>
                        secondLoading !== true && prevHandleClick()
                      }
                    >
                      Prev
                      <Image
                        alt="next"
                        src="/assets/left-arrow.png"
                        width={19}
                        height={19}
                      />
                    </button>
                  </div>
                )}
                <p>page n^{pageN}</p>
                <div
                  className={`buttonContainer ${
                    secondLoading === true && "loadingButtonContainer"
                  }`}
                >
                  <button
                    onClick={() => secondLoading !== true && nextHandleClick()}
                  >
                    Next
                    <Image
                      alt="next"
                      src="/assets/right-arrow.png"
                      width={19}
                      height={19}
                    />
                  </button>
                </div>
              </NextPageZone>
            )}
          </div>
        </div>
      </MainContentStyle>
    </div>
  );
};

export default Home;
