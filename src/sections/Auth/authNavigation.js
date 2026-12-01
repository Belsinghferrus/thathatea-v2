import { ROUTES } from "../../constant/routes";

export function getAuthReturnPath(locationState) {
  const fromState = locationState?.from;
  if (
    typeof fromState === "string" &&
    fromState.startsWith("/") &&
    fromState !== ROUTES.SIGNIN &&
    fromState !== ROUTES.SIGNUP
  ) {
    return fromState;
  }

  try {
    const saved = sessionStorage.getItem("thatha_auth_return_to");
    if (
      saved &&
      saved.startsWith("/") &&
      saved !== ROUTES.SIGNIN &&
      saved !== ROUTES.SIGNUP
    ) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }

  return ROUTES.HOME;
}
