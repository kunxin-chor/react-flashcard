import { atomWithStorage, RESET } from "jotai/utils";
import { useAtom } from "jotai";
import { login as apiLogin } from "../api/flashcardApi";        

const tokenAtom = atomWithStorage("token", "", undefined, { getOnInit: true });

const useAuth = () => {
    const [token, setToken] = useAtom(tokenAtom);
    
    const login = async (user) => {
        const response = await apiLogin(user);
        setToken(response.token);
    }

    const logout = () => {
        // remove the token from localstorage as well
        setToken(RESET);
    }

    return { token, login, logout };
}

export { useAuth };