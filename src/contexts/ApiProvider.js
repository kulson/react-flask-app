import { createContext, useContext } from "react";
import ZzuApiClient from "../ZzuApiClient";
import { useFlash } from "./FlashProvider";

const ApiContext = createContext();

export default function ApiProvider({ children }) {
  const flash = useFlash();

  const onError = () => {
    flash("Wystąpił nieoczkiwany błąd. Spróbuj ponowanie później.", "danger");
  };

  const api = new ZzuApiClient(onError);

  return <ApiContext.Provider value={api}>{children}</ApiContext.Provider>;
}

export function useApi() {
  return useContext(ApiContext);
}
