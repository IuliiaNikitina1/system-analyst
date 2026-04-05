// import { HStack, Image } from "@chakra-ui/react";
// import logo from "../assets/logo.webp";
// import ColorModeSwitch from "./ColorModeSwitch";

import axios from 'axios';
import {useTranslation} from "react-i18next";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import translationEN from "../locales/en/translation.json";
import translationRU from "../locales/ru/translation.json";
import translationDE from "../locales/de/translation.json";
import LanguageSwitcher from './LanguageSwitcher';

const resources = {
    en: {
        translation: translationEN,
    },
    de: {
        translation: translationDE,
    },
    ru: {
        translation: translationRU,
    },
};

i18n.use(initReactI18next).init({
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: {
        escapeValue: false,
    },
});

const NavBar = () => {

    const {t} = useTranslation();

    const toggleEducation = () => {
        document.getElementById("myDropdownEducation").classList.toggle("show");
    }

    const toggleWork = () => {
        document.getElementById("myDropdownWork").classList.toggle("show");
    }

    return (
    <>
    <nav className="nav-menu header5">
        <ul className="nav-menu__list menu5">
            
            <li className="nav-menu__list-item hover-underline-animation">
                <a href="#about-me">{t("about-me")}</a>
            </li>

            <li className="dropdown nav-menu__list-item hover-underline-animation">
                <div onClick={toggleEducation} className="dropbtn">
                    <a href="#education">{t("education")}</a>
                    <img className="nav-menu__list-img-arrow" src="../down-arrow-svgrepo-com.svg" alt="" />
                </div>
                <div id="myDropdownEducation" className="dropdown-content">
                    <a href="#academic-education">{t("academic-education")}</a>
                    <a href="#courses">{t("courses")}</a>                </div>
            </li>

            <li className="nav-menu__list-item hover-underline-animation">
                <a href="#work">{t("work-experience")}</a>
            </li>

            {/* <li className="nav-menu__list-item hover-underline-animation">
                <div onClick={toggleWork} className="dropbtn">
                    <a href="#work-experience">{t("work-experience")}</a>
                    <img className="nav-menu__list-img-arrow" src="../down-arrow-svgrepo-com.svg" alt="" />
                </div>
                <div id="myDropdownWork" className="dropdown-content">
                    <a href="#work-experience">{t("work-experience")}</a>
                    <a href="#portfolio">{t("portfolio")}</a>
                </div>
            </li> */}
        </ul>

        <LanguageSwitcher></LanguageSwitcher>
    </nav>

    {/* <ColorModeSwitch></ColorModeSwitch> */}
    </>
  );
};

export default NavBar;
