import { useEffect, useState } from "react";
import { authService } from "../services/auth.service";

export function useAuth() {
  const [state, setState] = useState({ loading: true, user: null });

  useEffect(() => {
    let alive = true;
    authService
      .me()
      .then((user) => alive && setState({ loading: false, user }))
      .catch(() => alive && setState({ loading: false, user: null }));
    return () => { alive = false; };
  }, []);

  return state;
}
