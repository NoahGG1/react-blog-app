import {createContext, useContext} from 'react'

const Auth = createContext();

export const useUsername = () => {
    const {user} = useContext(Auth);
    return user ? user.username : null;
}

export const useAuth = () => useContext(Auth);

export default Auth;