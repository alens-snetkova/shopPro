import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { Context } from "../main.jsx";
import "../index.css";
import {
  LOGIN_ROUTE,
  SHOP_ROUTE,
  CATALOG_ROUTE,
  ADMIN_ROUTE,
} from "../utilits/consts.js";

const NavBar = observer(() => {
  const { user } = useContext(Context);
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <div className="navbar-container">
        <nav className="navbar-links">
          <Link to={SHOP_ROUTE} className="navbar-link">
            Главная
          </Link>
          <Link to={CATALOG_ROUTE} className="navbar-link">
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
              <Link to={ADMIN_ROUTE} className="navbar-btn-admin">
                Админ.панель
              </Link>
              <button
                className="navbar-btn-login"
                onClick={() => {
                  user.setUser({});
                  user.setIsAuth(false);
                  navigate(LOGIN_ROUTE);
                }}
              >
                Выйти
              </button>
            </>
          ) : (
            <Link to={LOGIN_ROUTE} className="navbar-btn-login">
              Войти
            </Link>
          )}
        </div>
      </div>
    </header>
  );
});

export default NavBar;
