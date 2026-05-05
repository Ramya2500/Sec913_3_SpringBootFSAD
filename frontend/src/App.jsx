import { useEffect, useRef, useState } from 'react';
import { imgurl, callApi, apibaseurl } from './lib';
import './App.css';
import ProgressBar from './components/ProgressBar.jsx';

const App = () => {
    const [isSignin, setIsSignIn] = useState(true);
    const finput = useRef();
    const [isProgress, setIsProgress] = useState(false);
    const [errorData, setErrorData] = useState({});

    const [signupData, setSignupData] = useState({
        fullname: "",
        phone: "",
        email: "",
        role: "",
        password: "",
        retypepassword: ""
    });

    const [signinData, setSigninData] = useState({
        username: "",
        password: ""
    });

    useEffect(() => {
        setTimeout(() => {
            finput.current?.focus();
        }, 0);
    }, [isSignin]);

    function switchWindow() {
        setIsSignIn(prev => !prev);
        setErrorData({});

        setSigninData({
            username: "",
            password: ""
        });

        setSignupData({
            fullname: "",
            phone: "",
            email: "",
            role: "",
            password: "",
            retypepassword: ""
        });
    }

    function handleSigninInput(e) {
        const { name, value } = e.target;

        setSigninData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function handleSignupInput(e) {
        const { name, value } = e.target;

        setSignupData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function validateSignup() {
        let errors = {};

        if (signupData.fullname === "") errors.fullname = true;
        if (signupData.phone === "") errors.phone = true;
        if (signupData.email === "") errors.email = true;
        if (signupData.role === "") errors.role = true;
        if (signupData.password === "") errors.password = true;

        if (
            signupData.retypepassword === "" ||
            signupData.password !== signupData.retypepassword
        ) {
            errors.retypepassword = true;
        }

        setErrorData(errors);

        return Object.keys(errors).length > 0;
    }

    function validateSignin() {
        let errors = {};

        if (signinData.username === "") errors.username = true;
        if (signinData.password === "") errors.password = true;

        setErrorData(errors);

        return Object.keys(errors).length > 0;
    }

    function signin() {
        if (validateSignin()) return;

        setIsProgress(true);

        callApi(
            "POST",
            apibaseurl + "/authservice/signin",
            signinData,
            null,
            signinResponseHandler
        );
    }

    function signup() {
        if (validateSignup()) return;

        setIsProgress(true);

        const payload = {
            ...signupData,
            role: parseInt(signupData.role)
        };

        callApi(
            "POST",
            apibaseurl + "/authservice/signup",
            payload,
            null,
            signupResponseHandler
        );
    }

    function signinResponseHandler(res) {
        if (res.code !== 200) {
            alert(res.message);
        } else {
            localStorage.setItem("token", res.jwt);
            window.location.replace("/home");
        }

        setIsProgress(false);
    }

    function signupResponseHandler(res) {
        alert(res.message);

        setIsProgress(false);

        setSignupData({
            fullname: "",
            phone: "",
            email: "",
            role: "",
            password: "",
            retypepassword: ""
        });

        finput.current?.focus();
    }

    return (
        <div className='app'>
            <div className='container' key={isSignin ? "signin" : "signup"}>
                <div className='container-header'>
                    <label>{isSignin ? "Login" : "Create Account"}</label>
                    <img src={imgurl + "logo.png"} alt='' />
                </div>

                <div className='container-content'>
                    {isSignin ? (
                        <>
                            <label>Username*</label>
                            <div className='input-group'>
                                <img src={imgurl + "user.png"} alt='' />
                                <input
                                    type='text'
                                    ref={finput}
                                    className={errorData.username ? 'error' : ''}
                                    placeholder='Enter email id'
                                    autoComplete='off'
                                    name='username'
                                    value={signinData.username}
                                    onChange={handleSigninInput}
                                />
                            </div>

                            <label>Password*</label>
                            <div className='input-group'>
                                <img src={imgurl + "padlock.png"} alt='' />
                                <input
                                    type='password'
                                    className={errorData.password ? 'error' : ''}
                                    placeholder='Enter password'
                                    name='password'
                                    value={signinData.password}
                                    onChange={handleSigninInput}
                                />
                            </div>

                            <p>
                                Forgot <span>Password?</span>
                            </p>

                            <button onClick={signin}>Let's start</button>

                            <label onClick={switchWindow}>
                                Don't have an account? <span>Sign up</span>
                            </label>
                        </>
                    ) : (
                        <>
                            <label>Full Name*</label>
                            <div className='input-group'>
                                <img src={imgurl + "user.png"} alt='' />
                                <input
                                    type='text'
                                    ref={finput}
                                    className={errorData.fullname ? 'error' : ''}
                                    placeholder='Enter full name'
                                    autoComplete='off'
                                    name='fullname'
                                    value={signupData.fullname}
                                    onChange={handleSignupInput}
                                />
                            </div>

                            <label>Mobile Number*</label>
                            <div className='input-group'>
                                <img src={imgurl + "phone.png"} alt='' />
                                <input
                                    type='text'
                                    className={errorData.phone ? 'error' : ''}
                                    placeholder='Enter mobile number'
                                    autoComplete='off'
                                    name='phone'
                                    value={signupData.phone}
                                    onChange={handleSignupInput}
                                />
                            </div>

                            <label>Email Address*</label>
                            <div className='input-group'>
                                <img src={imgurl + "email.png"} alt='' />
                                <input
                                    type='text'
                                    className={errorData.email ? 'error' : ''}
                                    placeholder='Enter email id'
                                    autoComplete='off'
                                    name='email'
                                    value={signupData.email}
                                    onChange={handleSignupInput}
                                />
                            </div>

                            <label>Role*</label>
                            <div className='input-group'>
                                <select
                                    className={errorData.role ? 'error' : ''}
                                    name='role'
                                    value={signupData.role}
                                    onChange={handleSignupInput}
                                >
                                    <option value=''>Select role</option>
                                    <option value='1'>User</option>
                                    <option value='2'>Manager</option>
                                    <option value='3'>Admin</option>
                                    <option value='4'>Guest</option>
                                </select>
                            </div>

                            <label>Password*</label>
                            <div className='input-group'>
                                <img src={imgurl + "padlock.png"} alt='' />
                                <input
                                    type='password'
                                    className={errorData.password ? 'error' : ''}
                                    placeholder='Enter password'
                                    autoComplete='off'
                                    name='password'
                                    value={signupData.password}
                                    onChange={handleSignupInput}
                                />
                            </div>

                            <label>Re-type Password*</label>
                            <div className='input-group'>
                                <img src={imgurl + "padlock.png"} alt='' />
                                <input
                                    type='password'
                                    className={errorData.retypepassword ? 'error' : ''}
                                    placeholder='Re-type your password'
                                    autoComplete='off'
                                    name='retypepassword'
                                    value={signupData.retypepassword}
                                    onChange={handleSignupInput}
                                />
                            </div>

                            <button onClick={signup}>Register</button>

                            <label onClick={switchWindow}>
                                Already have an account? <span>Sign in</span>
                            </label>
                        </>
                    )}
                </div>

                <div className='container-footer'>
                    Copyright @ 2026. All rights reserved.
                </div>
            </div>

            <ProgressBar isProgress={isProgress} />
        </div>
    );
};

export default App;