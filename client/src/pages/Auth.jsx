import React from "react";
import { REGISTRATION_ROUTE } from "../utilits/consts";
import { Link } from "react-router-dom";

const Auth = () => {
  return (
    <div className="auth-container">
      <h2 className="auth-title">Авторизация</h2>
      <form className="auth-form">
        <div className="auth-form-fields">
          <input className="auth-form-field" placeholder="Введите email" />
          <input className="auth-form-field" placeholder="Введите пароль" />
        </div>
        <div className="auth-form-buttons">
          <button className="auth-form-login">Войти</button>
          <div className="auth-form-signin">
            Нет аккаунта? <Link to={REGISTRATION_ROUTE}>Регистрация</Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Auth;
