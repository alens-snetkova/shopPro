import React from "react";
import { REGISTRATION_ROUTE, LOGIN_ROUTE } from "../utilits/consts";
import { Link, useLocation } from "react-router-dom";

const Auth = () => {
  const location = useLocation();
  const isLogin = location.pathname === LOGIN_ROUTE;

  return (
    <div className="auth-container">
      <h2 className="auth-title">{isLogin ? "Авторизация" : "Регистрация"}</h2>
      <form className="auth-form">
        <div className="auth-form-fields">
          <input className="auth-form-field" placeholder="Введите email" />
          <input className="auth-form-field" placeholder="Введите пароль" />
        </div>
        <div className="auth-form-buttons">
          <button className="auth-form-login">
            {isLogin ? "Войти" : "Зарегистрироваться"}
          </button>
          <div className="auth-form-signin">
            {isLogin ? (
              <>
                Нет аккаунта? <Link to={REGISTRATION_ROUTE}>Регистрация</Link>
              </>
            ) : (
              <>
                Есть аккаунт? <Link to={LOGIN_ROUTE}>Войти</Link>
              </>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default Auth;
