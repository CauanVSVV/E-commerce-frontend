import React, { useState } from "react";
import "./CSS/LoginSignup.css";
import { API_BASE_URL } from "../config";

const LoginSignup = () => {
  const [state, setState] = useState("Login");
  const [formdata, setFormdata] = useState({
    username: "",
    email: "",
    password: "",
  })

  const changeHandler = (e) => {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value,
    })
  }

  const login = async () => {
    console.log('login', formdata)
    let responseData;
    await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formdata)
    })
    .then((response)=> response.json())
    .then((data)=> {
      responseData = data;
    })

    if (responseData.success) {
      localStorage.setItem('auth-token', responseData.token);
      window.location.replace('/');
    } else {
      alert(responseData.errors);
    }
  }

  const signup = async () => {
    console.log('signup', formdata)
    let responseData;
    await fetch(`${API_BASE_URL}/signup`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formdata)
    })
    .then((response)=> response.json())
    .then((data)=> {
      responseData = data;
    })

    if (responseData.success) {
      localStorage.setItem('auth-token', responseData.token);
      window.location.replace('/');
    } else {
      alert(responseData.errors);
    }
  }


  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>{state}</h1>
        <div className="loginsinup-fields">
          {state === "Sign Up" ? (
            <input type="text" placeholder="Your Name" name="username" value={formdata.username} onChange={changeHandler} />
          ) : (
            <></>
          )}
          <input type="email" placeholder="Email Address" name="email" value={formdata.email} onChange={changeHandler} />
          <input type="password" placeholder="Password" name="password" value={formdata.password} onChange={changeHandler} />
        </div>
        <button onClick={() => {state === "Login" ? login() : signup()}}>Continue</button>
        {state === "Sign Up" ? (
          <p className="loginsignup-login">
            Already have an account? <span onClick={() => {setState("Login")}}>Login here</span>
          </p>
        ) : (
          <p className="loginsignup-login">
            Create an account? <span onClick={() => {setState("Sign Up")}}>Click here</span>
          </p>
        )}
        <div className="loginsignup-agree">
          <input type="checkbox" name="" id="" />
          <p>By continue, i agree to the terms of use & privacy policy</p>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
