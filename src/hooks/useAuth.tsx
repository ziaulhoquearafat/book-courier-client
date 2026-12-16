import { use } from "react";
import { AuthContext } from "../contexts/AuthContext/AuthContext";

const useAuth = () => {
  const authInfo = use(AuthContext);
  if (!authInfo) throw new Error("useAuth must be used inside <AuthProvider>");
  return authInfo;
};

export default useAuth;
