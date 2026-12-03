import { createContext, useContext, useState, type ReactNode } from "react";
import { cohorts } from "@/data/mock";
interface PrototypeState {
  cohortId: string;
  selectCohort: (id: string) => void;
}
const StateContext = createContext<PrototypeState>({ cohortId: "c1", selectCohort: () => {} });
export function PrototypeProvider({ children }: { children: ReactNode }) {
  const [cohortId, selectCohort] = useState(cohorts[0]?.id ?? "c1");
  return (
    <StateContext.Provider value={{ cohortId, selectCohort }}>{children}</StateContext.Provider>
  );
}
export function usePrototype() {
  return useContext(StateContext);
}
