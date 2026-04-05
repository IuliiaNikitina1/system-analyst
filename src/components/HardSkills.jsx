import React from 'react';
import axios from 'axios';
import {useTranslation} from "react-i18next";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import translationRU from "../locales/ru/translation.json";
import translationEN from "../locales/en/translation.json";
import translationDE from "../locales/de/translation.json";
import SelectCV from './SelectCV';
import { Divider } from '@chakra-ui/react';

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


const HardSkills = () => {

    const {t} = useTranslation();

    const openModal = (el) => {
        document.getElementById(`skill-${el}`).style.display = "block";
        // let all = document.querySelectorAll('.skill');
        // let odd = all.map((elem) => elem !== el)
        // for (let i=0; i <= odd.length; i++)
        //     odd[i].style.display = 'none';
    };

    const closeModal = (el) => {
        document.getElementById(`skill-${el}`).style.display = "none";
    }

    // let alldivs = [];
    // let all = document.getElementsByClassName('experience-window');
    // for (let i=0; i <= all.length; i++) {
    //     alldivs.push(all[i]);
    // }

    // for (let i=0; i <= alldivs.length; i++) {
    //         console.log(alldivs[i]);
            
    // }

    // const showDetails = (el) => {
        // for (let i=0; i <= alldivs.length; i++) {
        //     console.log(alldivs[i]);
        //     alldivs[i].style.display = 'none';
        // }
    // } 

    return (
    <>
    <p className="container-skills__text" style={{marginRight: "70rem"}}>
            Hard skills
            <img className="container-skills__text-img" src="/turn-left-arrows-svgrepo-com.svg" alt="" />
        </p>
        
        <div className="container-skills__wrapper">
            <div className="">
                    <button className="button-skill" onClick={() => {
                        openModal(1);
                    }}>
                        {t("relational-db")}
                        <img className="more-svg" src="/more-svgrepo-com.svg" alt="" />
                    </button>
                        <div id="skill-1" className="experience-window">
                            <span className="close" onClick={() => closeModal(1)}>
                                &times;
                            </span>

                            <button className="button-skill button-skill-modal">
                                {t("relational-db")}
                            </button>
                            <div className="experience-content__container">
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">MySQL</p>
                                    {t("mysql-db-experience")}
                                </div>
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">MS SQL Server</p>
                                    {t("ms-sql-server-db-experience")}
                                </div>
                                
                            </div>
                        </div>
            </div>

            <div className="">
                    <button className="button-skill" onClick={() => {openModal(2)}}>
                        {t("programming")}
                        <img className="more-svg" src="/more-svgrepo-com.svg" alt="" />
                    </button>
                    <div id="skill-2" className="experience-window">
                        <span className="close" onClick={() => closeModal(2)}>
                                &times;
                            </span>
                        
                        <button className="button-skill button-skill-modal">
                                {t("programming")}
                        </button>
              
                        <div className="experience-content__container">
                                
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">Python</p>
                                    {t("python-experience")}
                                </div>
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">JavaScript</p>
                                    {t("javascript-experience")}
                                </div>
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">TypeScript</p>
                                    {t("typescript-experience")}
                                </div>
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">C++</p>
                                    {t("c-plus-experience")}
                                </div>
                        </div>
                    </div>
                </div>

            <div className="">
                    <button className="button-skill" onClick={() => {openModal(3)}}>
                        {t("web")}
                        <img className="more-svg" src="/more-svgrepo-com.svg" alt="" />
                    </button>
                        
                        <div id="skill-3" className="experience-window">
                            <span className="close" onClick={() => {closeModal(3)}}>
                                &times;
                            </span>

                            <button className="button-skill button-skill-modal">
                                {t("web")}
                            </button>
                            
                            <div className="experience-content__container">
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">HTML</p> 
                                    {t("html-experience")}
                                </div>
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">CSS / SASS</p> 
                                    {t("css-experience")}
                                </div>
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">React</p> 
                                    {t("react-experience")}
                                </div>
                            </div>
                        </div>
            </div>

            <div className="">
                    <button className="button-skill" onClick={() => {openModal(4)}}>
                        SQL
                        <img className="more-svg" src="/more-svgrepo-com.svg" alt="" />
                    </button>

                        <div id="skill-4" className="experience-window">
                            <span className="close" onClick={() => closeModal(4)}>
                                &times;
                            </span>

                            <button className="button-skill button-skill-modal">
                                SQL
                            </button>


                            <div className="experience-content__container">
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">SQL</p>
                                    {t("sql-experience")}
                                </div>
                            </div>
                        </div>
            </div>

            <div className="">
                    <button className="button-skill" onClick={() => {openModal(5)}}>
                        {t("modelling")}
                        <img className="more-svg" src="/more-svgrepo-com.svg" alt="" />
                    </button>

                        <div id="skill-5" className="experience-window">
                            <span className="close" onClick={() => closeModal(5)}>
                                &times;
                            </span>

                            <button className="button-skill button-skill-modal">
                                {t("modelling")}
                            </button>

                            <div className="experience-content__container">
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">BPMN</p>
                                    {t("bpmn-experience")}
                                </div>
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">UML</p>
                                    {t("uml-experience")}
                                </div>
                            </div>
                        </div>
            </div>

            <div className="">
                    <button className="button-skill" onClick={() => {openModal(6)}}>
                        {t("computer-networks")}
                        <img className="more-svg" src="/more-svgrepo-com.svg" alt="" />
                    </button>

                        <div id="skill-6" className="experience-window">
                            <span className="close" onClick={() => closeModal(6)}>
                                &times;
                            </span>

                            <button className="button-skill button-skill-modal">
                                {t("computer-networks")}
                            </button>

                            <div className="experience-content__container">
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">{t("designing-computer-nets")}</p>
                                    {t("designing-computer-nets-experience")}
                                </div>
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">{t("nets-administration")}</p>
                                    {t("nets-administration-experience")}
                                </div>
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">{t("virtualisation")}</p>
                                    {t("virtualisation-experience")}
                                </div>
                            </div>
                        </div>
            </div>

            <div className="">
                    <button className="button-skill" onClick={() => {openModal(7)}}>
                        {t("documentation-management")}
                        <img className="more-svg" src="/more-svgrepo-com.svg" alt="" />
                    </button>
                        <div id="skill-7" className="experience-window">
                            <span className="close" onClick={() => closeModal(7)}>
                                &times;
                            </span>

                            <button className="button-skill button-skill-modal">
                                {t("documentation-management")}
                            </button>

                            <div className="experience-content__container">
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">{t("identifying-reqs")}</p>
                                    {t("identifying-reqs-experience")}
                                </div>
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">{t("documenting-reqs")}</p>
                                    {t("documenting-reqs-experience")}
                                </div>
                            </div>
                        </div>
            </div>

            <div className="">
                    <button className="button-skill" onClick={() => {openModal(8)}}>
                        {t("business-knowledge")}
                        <img className="more-svg" src="/more-svgrepo-com.svg" alt="" />
                    </button>
                        <div id="skill-8" className="experience-window">
                            <span className="close" onClick={() => closeModal(8)}>
                                &times;
                            </span>

                            <button className="button-skill button-skill-modal">
                                {t("business-knowledge")}
                            </button>

                            <div className="experience-content__container">
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">{t("economy-knowledge")}</p>
                                    {t("economy-knowledge-details")}
                                </div>
                                
                                <div className="experience-content">
                                    <img className="more-svg more-svg--content" src="/more-svgrepo-com.svg" alt="" />
                                    <p className="experience-content__name">{t("crm-knowledge")}</p>
                                    {t("crm-knowledge-details")}
                                </div>
                            </div>

                            
                        </div>
            </div>
        </div>
    </>
  )
}

export default HardSkills;