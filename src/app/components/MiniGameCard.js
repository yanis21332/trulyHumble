"use client";

import { useRouter } from "next/navigation";
import styled from "styled-components";

const LittleGameCard = styled.div`

  width: 274px;
  height: 275px;
  background: #f9f9f9;
  display: flex;
  flex-direction: column;
  box-shadow: gray 0 1px 5px;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    box-shadow: gray 0 2px 10px;
  }

  .imageZone {
    height: 155px;
    img {
      width: 274px;
      height: 155px;
    }
  }
  .gameNameZone,
  .additionalZone {
    padding-left: 10px;
    flex: 1;
    color: #494f5c;

    p {
      font-family: MONOSPACE;
      font-weight: bold;
      letter-separation: 1px;
    }
  }
  .gameNameZone {
    background: white;
    p {
      font-size: 1.3rem;
      padding-top: 5px;
    }
  }
  .additionalZone {
    background: #f9f9f9;
    display: flex;
    gap: 10px;
    align-items: center;
    flex-wrap: wrap;
    p {
      font-size: 1.1rem;
    }
  }
`;

const MiniGameCard = ({ game }) => {
  const router = useRouter();

  return (
    <LittleGameCard
      onClick={() => router.push(`/games/${game.id}`)}
      className="littleGameCard"
    >
      <div className="imageZone">
        <img alt="game" src={game.background_image} />
      </div>
      <div className="gameNameZone">
        <p>{game.name}</p>
      </div>
      <div className="additionalZone">
        {game.genres &&
          game.genres.map((g, i) => {
            return (
              <p key={i}>
                {g.name}{" "}
                {game.genres[i + 1] !== null && game.genres[i + 1] !== undefined
                  ? ","
                  : ``}
              </p>
            );
          })}
      </div>
    </LittleGameCard>
  );
};

export default MiniGameCard;
