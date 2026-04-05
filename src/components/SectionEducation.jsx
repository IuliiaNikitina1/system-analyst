import React from 'react';
import axios from 'axios';
import {useTranslation} from "react-i18next";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import translationRU from "../locales/ru/translation.json";
import translationEN from "../locales/en/translation.json";
import translationDE from "../locales/de/translation.json";
import Courses from './Courses';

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

const SectionEducation = () => {

    const {t} = useTranslation();
    
    return (
    <>
    <section id="academic-education" className="third-section">
        <p className="section__title third-section__title">{t("section-education-title")}</p>
        <div className="timeline">

                <div className="timeline-div left">
                    <div className="timeline-content">

                    <div className="timeline-content__button">{t("school")}</div>

                    <h2 className="timeline-point__time">2009-2020</h2>
                    <p className="timeline-point__name">
                        <a className="timeline-point__link" href="#">{t("school-619")}</a>
                    </p>

                    <div className="grade-div">
                        <span className="grade">{t("grade")}</span>
                        <p>{t("school-grade")}</p>
                    </div>

                    <div className="timeline-point__location">
                        <img className="timeline-point__location-marker" src="/icons8-place-marker-50.png" alt="" />
                        <p>{t("spb-location")}</p>
                    </div>
                    </div>
                </div>


                <div className="timeline-div right">
                    <div className="timeline-content">
                    <div className="timeline-content__button">{t("bachelor")}</div>

                    <h2 className="timeline-point__time">2020-2024</h2>
                    <p className="timeline-point__name">
                        <a className="timeline-point__link" href="https://en.itmo.ru/">{t("ITMO")}</a>
                    </p>
                    
                    {/* <img src="/arrow-sub-down-right-svgrepo-com.svg" alt="" className="sub-down-arrow-faculty" /> */}
                    <p className="faculty">{t("ITMO-faculty")}</p>

                    {/* <img src="/arrow-sub-down-right-svgrepo-com.svg" alt="" className="sub-down-arrow-programme" /> */}
                    <p className="programme">{t("ITMO-programme")}</p>

                    <div className="grade-div">
                        <span className="grade">{t("grade")}</span>
                        <p>{t("ITMO-grade")}</p>
                    </div>

                    <div className="timeline-point__location">
                        <img className="timeline-point__location-marker" src="/icons8-place-marker-50.png" alt="" />
                        <p>{t("spb-location")}</p>
                    </div>

                    </div>
                </div>
                <div className="timeline-div left between">
                    <div className="timeline-content">
                    
                    <div className="timeline-content__button">{t("exchange")}</div>

                    <h2 className="timeline-point__time">09/2023-03/2024</h2>
                    <p className="timeline-point__name">
                        <a className="timeline-point__link" href="https://www.th-deg.de/en">{t("DIT")}</a>
                    </p>
                    
                    <span>{t("DIT-description")}</span>

                    <div className="timeline-point__location">
                        <img className="timeline-point__location-marker" src="/icons8-place-marker-50.png" alt="" />
                        <p>{t("DIT-location")}</p>
                    </div>

                    </div>
                </div>
                <div className="timeline-div right between">
                    <div className="timeline-content">
                        <p className="timeline-content__button">{t("master")}</p>

                    <h2 className="timeline-point__time">2024-{t("now")}</h2>
                    <p className="timeline-point__name">
                        <a className="timeline-point__link" href="https://www.th-nuernberg.de/en/">{t("THN")}</a> 
                    </p>

                    <p className="programme programme-thn">{t("THN-programme")}</p>

                    <div className="grade-div">
                        <span className="grade">{t("grade")}</span>
                        <p>{t("THN-grade")}</p>
                    </div>

                    <div className="timeline-point__location">
                        <img className="timeline-point__location-marker" src="/icons8-place-marker-50.png" alt="" />
                        <p>{t("THN-location")}</p>
                    </div>

                    </div>
                </div>
            </div>

            <Courses></Courses>
    </section>
    </>
  )
}

export default SectionEducation;