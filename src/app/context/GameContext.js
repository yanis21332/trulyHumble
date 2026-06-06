"use client";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";

const GamesContext = createContext();

export const GamesProvider = ({ children }) => {
  const [games, setGames] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const pathname = usePathname();

  useEffect(()=>{
    setIsSearching(false);
  },[pathname])
  return (
    <GamesContext.Provider value={{ games, setGames,isSearching,setIsSearching }}>
      {children}
    </GamesContext.Provider>
  );
};

export const useGames = () => useContext(GamesContext);