import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useAuth} from './Auth';

function Login(){
    const {login} = useAuth();
    const navigate = useNavigate();
    const [userData, setUserData] = useState({
        username: '',
        password: '',
    });
    const onSubmit = (e) => {
        e.preventDefault();
        login(userData.username);
    

    if(!userData.username.trim() || !userData.password.trim()){
        setError("Please fill out both boxes")
        return;
    }

    const success = login(userData.username, userData.password);

    if(success){
        navigate('/blog');
    } else {
        setError('Invalid username or password')
    }
    }
    return (
        <div className="login">
            <h1>Log In to My Blog</h1>
            <p>Sign in to join the conversation and leave comments.</p>
            <form className='login_form' onSubmit={onSubmit}>
            <input 
            placeholder="Username"
            className="border"
            value = {userData.username} 
            onChange = {e => setUserData({...userData, username: e.target.value})}
            />
            <input 
            placeholder="Password"
            type="password"
            className="border"
            value = {userData.password} 
            onChange = {e => setUserData({...userData, password: e.target.value})}
            />
            <button type="submit">Log In</button>
            </form>
        </div>
    );
}

export default Login;