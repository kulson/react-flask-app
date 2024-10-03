import { createContext, useCallback } from "react";
import { useApi } from "./ApiProvider";
import { useContext } from "react";

const PaymentContext = createContext();

export default function PaymentProvider({ children }) {
  const api = useApi();

  const payment = useCallback(async () => {
    const result = await api.payment();
    return result;
  }, [api]);

  return (
    <PaymentContext.Provider value={{ payment }}>
      {children}
    </PaymentContext.Provider>
  );
}

export function usePayment() {
  return useContext(PaymentContext);
}
