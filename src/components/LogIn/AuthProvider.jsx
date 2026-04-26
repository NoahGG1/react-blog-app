import React, {useState} from 'react'
import Auth from './Auth';

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);

    const login = (username, password) => {
        if(username && password){
            setUser({username});
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <Auth.Provider value = {{user, login, logout}}>
            {children}
        </Auth.Provider>
    );
};

export {useAuth} from './Auth'