"use client";

import styled from "styled-components";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useGames } from "../context/GameContext";

const HeaderStyle = styled.header`
  width: 100%;
  height: 70px;
  background-color: #3b3e48;
  display: flex;
  z-index: 12;
  justify-content: center;
  align-items: center;
  color: white;
  border-bottom: 1px solid #0000007a;
  position: relative;
  .headerContainer {
    width: 85%;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .headerLogo {
      cursor: pointer;
      h1 {
        font-size: 1.8rem;
        font-weight: 500;
        font-family: "Humble";
        letter-spacing: 3px;
        user-select: none;
      }
    }
    .searchBar {
      position: relative;
      width: 30%;

      input {
        padding: 10px;
        background-color: #282c34;
        color: white;
        font-size: inherit;
        width: 97%;
        height: 32px;
        border: none;
        font-weight: bold;
        letter-spacing: 1px;
        outline: none;
        border-radius: 5px;
      }
      .searchIcon {
        position: absolute;
        right: 10px;
        top: 50%;
        transform: translateY(-50%);
        opacity: ${(props) => (props.issearching === "true" ? 1 : 0.6)};
        cursor: pointer;
      }
    }
  }
`;

const Header = ({}) => {
  const router = useRouter();
  const pathname = usePathname();

  const { isSearching, setIsSearching } = useGames();

  const handleSubmit = (e) => {
    const value = e.target.value;
    e.preventDefault();
    if (value.trim() !== "") {
      router.push(`/search/${encodeURIComponent(value)}`);
    }
  };

  return (
    <HeaderStyle issearching={isSearching.toString()} className="header">
      <div className="headerContainer">
        <div
          className="headerLogo"
          onClick={() => pathname !== "/" && router.push("/")}
        >
          <h1>Truly Humble</h1>
        </div>
        <div className="searchBar">
          <input
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSubmit(e);
              }
            }}
            onFocus={() => setIsSearching(true)}
            onBlur={() => setIsSearching(false)}
            type="text"
            placeholder="Search..."
          />
          <Image
            alt="search"
            src="/assets/search.png"
            width={24}
            height={24}
            className="searchIcon"
          />
        </div>
      </div>
    </HeaderStyle>
  );
};

export default Header;
