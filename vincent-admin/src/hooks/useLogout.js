import { authService } from "../services/auth.service";

export function useLogout() {
  return async () => {
    try {
      await authService.logout();
    } finally {
      window.location.href = "/login";
    }
  };
}
