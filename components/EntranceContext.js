"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EntranceContext = createContext({
  isEntranceComplete: false,
  markEntranceComplete: () => {},
});

export function EntranceProvider({ children }) {
  const [isEntranceComplete, setIsEntranceComplete] = useState(false);

  const markEntranceComplete = useCallback(() => {
    setIsEntranceComplete(true);
  }, []);

  useEffect(() => {
    if (isEntranceComplete) {
      ScrollTrigger.refresh();
    }
  }, [isEntranceComplete]);

  return (
    <EntranceContext.Provider value={{ isEntranceComplete, markEntranceComplete }}>
      {children}
    </EntranceContext.Provider>
  );
}

export function useEntrance() {
  return useContext(EntranceContext);
}
