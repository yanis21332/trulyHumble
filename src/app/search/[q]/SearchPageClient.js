"use client";

import Header from "@/app/components/Header";
import MiniGameCard from "@/app/components/MiniGameCard";
import { useGames } from "@/app/context/GameContext";
import axios from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styled from "styled-components";

const BlackFilter = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: #00000048;
  z-index: 11;
  height: 100vh;
`;
const SearchPageContentContainer = styled.div`
  background: #e4e7ed;
  height: 100%;
  min-height: calc(100vh - 71px);

  .searchPageContent {
    padding-top: 18px;
    height: 100%;
    width: 85%;
    margin: auto;

    .topPart {
      .ResultsFoundN {
        font-size: 26px;
        margin: 0 0 10px;
        font-weight: normal;
        color: #494f5c;
        font-family: system-ui;
      }

      .searchInputContainer {
        display: flex;
        align-items: center;
        position: relative;
        width: 96%;

        img {
          position: absolute;
          right: 0;
          opacity: 0.5;
          margin-right: 7px;
        }

        .searchInput {
          width: 100%;
          color: #494f5c;
          padding: 5px;
        }
      }
    }
    .gamesList {
      margin-top: 55px;
      padding-bottom: 30px;
      .games {
        display: flex;
        flex-wrap: wrap;
        gap: 15px;
      }
    }
  }
`;

const SearchPageClient = ({ query }) => {
  const [filteredGames, setFilteredGames] = useState([]);
  const apiKey = process.env.NEXT_PUBLIC_RAWG_API_KEY;

  const decodedQuery = decodeURIComponent(query);

  const { isSearching } = useGames();

  const { games, setGames } = useGames();

  useEffect(() => {
    if (query) {
      console.log("filtrage en cours ...");
    }
    axios
      .get(
        `https://api.rawg.io/api/games?search=${encodeURIComponent(
          query
        )}&key=${apiKey}`
      )
      .then((res) => {
        console.log(res);
        setFilteredGames(res.data.results);
        setGames((prev) => [...prev, ...res.data.results]);
      })
      .catch((err) => {
        console.error("Erreur RAWG API:", err);
      });
  }, []);

  const router = useRouter();

  const handleSubmit = (e) => {
    const value = e.target.value;
    e.preventDefault();
    if (value.trim() !== "") {
      router.push(`/search/${encodeURIComponent(value)}`);
    }
  };

  return (
    <div className="containerOfSearchPage">
      <Header />
      <SearchPageContentContainer className="searchPageContentContainer">
        {isSearching === true && <BlackFilter id="black_filter"></BlackFilter>}
        <div className="searchPageContent">
          <div className="topPart">
            <h1 className="ResultsFoundN title">
              {filteredGames.length} results found !
            </h1>
            <div className="searchInputContainer">
              <input
                type="text"
                placeholder="Game Name..."
                className="searchInput"
                defaultValue={decodedQuery}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSubmit(e);
                  }
                }}
              />
              <Image
                alt="search"
                src="/assets/blackSearch.png"
                width={20}
                height={20}
                className="searchIcon"
              />
            </div>
          </div>
          <div className="gamesList">
            <div className="games">
              {filteredGames.map((game, i) => (
                <MiniGameCard key={i} game={game} />
              ))}
            </div>
          </div>
        </div>
      </SearchPageContentContainer>
    </div>
  );
};

export default SearchPageClient;
