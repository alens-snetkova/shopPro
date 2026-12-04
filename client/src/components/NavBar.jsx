import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { Context } from "../main.jsx";
import "../index.css";
import { SHOP_ROUTE } from "../utilits/consts.js";

const NavBar = observer(() => {
  const { user } = useContext(Context);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <nav className="navbar-links">
          <Link to={SHOP_ROUTE} className="navbar-link">
            Главная
          </Link>
          <Link to="/catalog" className="navbar-link">
            Каталог
          </Link>
        </nav>

        <Link to={SHOP_ROUTE} className="navbar-logo">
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
                onClick={() => user.setIsAuth(false)}
              >
                Выйти
              </button>
            </>
          ) : (
            <>
              <button className="navbar-btn-signin">Регистрация</button>
              <button
                className="navbar-btn-login"
                onClick={() => user.setIsAuth(true)}
              >
                Войти
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
});

export default NavBar;
