import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Context } from "../main.jsx";
import "../index.css";

const NavBar = () => {
  const { user } = useContext(Context);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <nav className="navbar-links">
          <Link to="/" className="navbar-link">
            Главная
          </Link>
          <Link to="/catalog" className="navbar-link">
            Каталог
          </Link>
        </nav>

        <Link to="/" className="navbar-logo">
          GearLab
        </Link>

        <div className="navbar-actions">
          {user.isAuth ? (
            <>
              <Link to="/basket" className="navbar-btn-basket">
                Корзина
              </Link>
              <button
                className="navbar-btn-logout"
                onClick={() => console.log("logout")}
              >
                Выйти
              </button>
            </>
          ) : (
            <>
              <Link to="/registration" className="navbar-btn-signin">
                Зарегистрироваться
              </Link>
              <Link to="/login" className="navbar-btn-login">
                Войти
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default NavBar;
