import React from 'react';
import NavBar from './NavBar';
import axios from 'axios';
import {useTranslation} from "react-i18next";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import translationRU from "../locales/ru/translation.json";
import translationEN from "../locales/en/translation.json";
import translationDE from "../locales/de/translation.json";
import SelectCV from './SelectCV';

const resources = {
    ru: {
        translation: translationRU,
    },
    en: {
        translation: translationEN,
    },
    de: {
        translation: translationDE,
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

const SectionMain = () => {

    const {t} = useTranslation();

    const scrollFunction = () => {
        if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
            document.getElementById("myBtn").style.display = "block";
        } else {
            document.getElementById("myBtn").style.display = "none";
        }
    };

    window.onscroll = function() {scrollFunction()};

    const topFunction = () => {
        document.body.scrollTop = 0; // For Safari
        document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
    };

    return (
    <>
    <button onClick={() => topFunction()} id="myBtn">
        <img className="btn-go-to-top" src="/arrow-to-top-svgrepo-com.svg" alt="" />
    </button>
    
    <div className="scroll-watcher"></div>
    <section className="container main-section">
        <NavBar></NavBar>
        <div className="left-wrapper">
            {/* <img className="left-wrapper__img-small fade-in-image" src="../photo-amsterdam-close.jpeg" alt="photo-small" /> */}
            <img className="left-wrapper__img fade-in-image" src="../photo-amsterdam-close.jpeg" alt="photo" />
        </div>
        <div className="right-wrapper">
            <div className="right-wrapper__description-box">
                <p className="right-wrapper__description-title">{t("i-am-iuliia")}</p>
                <div className="right-wrapper__description-text">{t("profession")}</div>
                <SelectCV></SelectCV>
                <div className="right-wrapper__icons-box">
                    <div className="icons__item icons__item-leet">
                            <a href="https://leetcode.com/u/iuliiankt/">
                                <img className="icons__item-img" src="../leetcode-svgrepo-com.svg" alt="leetcode" />
                            </a>
                        </div>
                    <div className="icons__item icons__item-github">
                        <a href="https://github.com/IuliiaNikitina1">
                            <img className="icons__item-img" src="../github.png" alt="github" />
                        </a>
                    </div>
                    <div className="icons__item icons__item-telegram">
                            <a href="http://linkedin.com/in/iuliia-nikitina-0a849b330">
                                <img className="icons__item-img" src="../linkedin.png" alt="linkedin" />
                            </a>
                        </div>

                    <div className="icons__item">
                        <a className="link-to-email" href="mailto:iuliia.nkt@gmail.com">
                            <img className="icons__item-img" style={{marginBottom: ".5rem"}} src="../email-black.svg" alt="email" />
                        </a>
                    </div>
                </div>

                {/* <div className="hint-email">
                        
                        <img src="../bracket-curly-right.svg" alt="bracket-curly-right" className="hint-email__img" />
                        <p className="hint-email__text">Contact me</p>
                </div> */}


            </div>
        </div>
    </section>
    </>
  )
}

export default SectionMain;