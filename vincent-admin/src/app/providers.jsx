import { createContext, useMemo, useState } from "react";

export const AppCtx = createContext(null);

export default function Providers({ children }) {
  const [toast, setToast] = useState(null);

  const value = useMemo(
    () => ({
      toast,
      setToast,
    }),
    [toast]
  );

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}
