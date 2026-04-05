import axios from 'axios';
import { useState } from 'react';
import {useTranslation} from "react-i18next";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import translationRU from "../locales/ru/translation.json";
import translationEN from "../locales/en/translation.json";
import translationDE from "../locales/de/translation.json";
import CoursesList from './CoursesList';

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


const Courses = () => {

    const {t} = useTranslation();

    const [elems, setElems] = useState(CoursesList);

    // const selectAll = document.getElementById("all");
    // const selectWeb = document.getElementById("web");
    // const selectProg = document.getElementById("prog");
    // const selectAnalysis = document.getElementById("analysis");

    // const courseWeb1 = document.getElementById("course-web-1");
    // const courseWeb2 = document.getElementById("course-web-2");
    // const courseWeb3 = document.getElementById("course-web-3");
    // const courseWeb4 = document.getElementById("course-web-4");

    // const courseProg1 = document.getElementById("course-prog-1");
    // const courseProg2 = document.getElementById("course-prog-2");
    // const courseProg3 = document.getElementById("course-prog-3");

    // const courseAnalysis1 = document.getElementById("course-analysis-1");
    // const courseAnalysis2 = document.getElementById("course-analysis-2");

    // console.log(document.getElementById("course-web-1"));

    const filterSelect = (category) => {
        if (category === 'all') {
            console.log('all');
            document.getElementById("course-web-1").style.display = 'block';
            document.getElementById("course-web-2").style.display = 'block';
            document.getElementById("course-web-3").style.display = 'block';
            document.getElementById("course-web-4").style.display = 'block';
            document.getElementById("course-prog-1").style.display = 'block';
            document.getElementById("course-prog-2").style.display = 'block';
            document.getElementById("course-prog-3").style.display = 'block';
            document.getElementById("course-analysis-1").style.display = 'block';
            document.getElementById("course-analysis-2").style.display = 'block';
        }
        if (category === 'web') {
            document.getElementById("course-web-1").style.display = 'block';
            document.getElementById("course-web-2").style.display = 'block';
            document.getElementById("course-web-3").style.display = 'block';
            document.getElementById("course-web-4").style.display = 'block';
            document.getElementById("course-prog-1").style.display = 'none';
            document.getElementById("course-prog-2").style.display = 'none';
            document.getElementById("course-prog-3").style.display = 'none';
            document.getElementById("course-analysis-1").style.display = 'none';
            document.getElementById("course-analysis-2").style.display = 'none';
        } 
        if (category === 'programming') {
            document.getElementById("course-prog-1").style.display = 'block';
            document.getElementById("course-prog-2").style.display = 'block';
            document.getElementById("course-prog-3").style.display = 'block';
            document.getElementById("course-web-1").style.display = 'none';
            document.getElementById("course-web-2").style.display = 'none';
            document.getElementById("course-web-3").style.display = 'none';
            document.getElementById("course-web-4").style.display = 'none';
            document.getElementById("course-analysis-1").style.display = 'none';
            document.getElementById("course-analysis-2").style.display = 'none';
        }
        if (category === 'analysis') {
            document.getElementById("course-web-1").style.display = 'none';
            document.getElementById("course-web-2").style.display = 'none';
            document.getElementById("course-web-3").style.display = 'none';
            document.getElementById("course-web-4").style.display = 'none';
            document.getElementById("course-prog-1").style.display = 'none';
            document.getElementById("course-prog-2").style.display = 'none';
            document.getElementById("course-prog-3").style.display = 'none';
            document.getElementById("course-analysis-1").style.display = 'block';
            document.getElementById("course-analysis-2").style.display = 'block';
        }
    };

    return (
    <>
        <section id="courses" className="container projects-section">
            <p className="section__title">{t("courses-title")}</p>
            
            <div className="portfolio-search__container">
                <button id="all" className="button-filter active" onClick={() => {
                    filterSelect('all');
                    // if (selectAll.style.backgroundColor !== 'var(--green)') 
                    document.getElementById("all").style.backgroundColor = "var(--green)";
                    document.getElementById("web").style.backgroundColor = "#666";
                    document.getElementById("prog").style.backgroundColor = "#666";
                    document.getElementById("analysis").style.backgroundColor = "#666";
                }}>
                    {t("show-all")}
                </button>
                <button id="web" className="button-filter" onClick={() => {
                    filterSelect('web');
                    document.getElementById("web").style.backgroundColor = "var(--green)";
                    document.getElementById("all").style.backgroundColor = "#666";
                    document.getElementById("prog").style.backgroundColor = "#666";
                    document.getElementById("analysis").style.backgroundColor = "#666";
                }}>
                    {t("web-development-courses")}
                </button>
                <button id="prog" className="button-filter" onClick={() => {
                    filterSelect('programming');
                    document.getElementById("all").style.backgroundColor = "#666";
                    document.getElementById("web").style.backgroundColor = "#666";
                    document.getElementById("prog").style.backgroundColor = "var(--green)";
                    document.getElementById("analysis").style.backgroundColor = "#666";
                }}>
                    {t("programming-courses")}
                </button>
                <button id="analysis" className="button-filter" onClick={() => {
                    filterSelect('analysis');
                    document.getElementById("all").style.backgroundColor = "#666";
                    document.getElementById("web").style.backgroundColor = "#666";
                    document.getElementById("prog").style.backgroundColor = "#666";
                    document.getElementById("analysis").style.backgroundColor = "var(--green)";
                }}>
                    {t("analysis-courses")}
                </button>
            </div>

            <div className="courses__div">
                <div id="course-web-1" className="courses__wrapper course-web">
                    <div className="courses__course-card">
                        <div className="courses__course-title">
                            
                            <a href="https://www.udemy.com/course/the-complete-javascript-course/">
                                The Complete JavaScript Course 2023
                            </a>
                        </div>
                        <div className="courses__course-infotitle">{t("author")}</div> 
                        <p>Jonas Schmedtmann</p>
                        <div className="courses__course-infotitle">{t("platform")}</div> 
                        <p>Udemy</p>
                        <div className="course-open-content courses__course-infotitle">
                            {t("content")}
                            <span className="course-tip course-tip-small">
                                {t("js-content")}
                            </span>
                        </div>

                    </div>

                    <span className="ribbon">
                        <img className="container-languages__flag ribbon-flag" src="/united-kingdom-flag-icon.svg" alt="" />
                    </span>
                    
                </div>

                <div id="course-web-2" className="courses__wrapper course-web">
                    <div className="courses__course-card">
                        <div className="courses__course-title">
                            
                            <a href="https://codewithmosh.com/p/ultimate-react-part1">
                                React 18
                            </a>
                        </div>
                        <div className="courses__course-infotitle">{t("author")}</div> 
                        <p>Mosh Hamedani</p>
                        <div className="courses__course-infotitle">{t("platform")}</div> 
                        <p>Udemy</p>
                        
                        <div className="course-open-content courses__course-infotitle">
                            {t("content")}
                            <span className="course-tip">
                                {t("react-content")}
                            </span>
                        </div>
                                        
                    </div>

                    <span className="ribbon">
                        <img className="container-languages__flag ribbon-flag" src="/united-kingdom-flag-icon.svg" alt="" />
                    </span>
                    
                </div>

                <div id="course-web-3" className="courses__wrapper course-web">
                    <div className="courses__course-card">
                        <div className="courses__course-title">
                            <a href="https://www.udemy.com/course/nodejs-master-class/">
                                The Complete Node.js Course
                            </a>
                        </div>
                        <div className="courses__course-infotitle">{t("author")}</div> 
                        <p>Mosh Hamedani</p>
                        <div className="courses__course-infotitle">{t("platform")}</div> 
                        <p>Udemy</p>
                        
                        <div className="course-open-content courses__course-infotitle">
                            {t("content")}
                            <span className="course-tip">
                                {t("nodejs-content")}
                            </span>
                        </div>
                                        
                    </div>

                    <span className="ribbon">
                        <img className="container-languages__flag ribbon-flag" src="/united-kingdom-flag-icon.svg" alt="" />
                    </span>
                    
                </div>

                <div id="course-web-4" className="courses__wrapper course-web">
                    <div className="courses__course-card">
                        <div className="courses__course-title">
                            <a href="https://stepik.org/course/118223/info">
                                {t("advanced-web-develop")}
                            </a>
                        </div>
                        <div className="courses__course-infotitle">{t("author")}</div> 
                        <p>{t("dmitriy-fokeev")}</p>
                        <div className="courses__course-infotitle">{t("platform")}</div> 
                        <p>Stepik</p>

                        <div className="course-open-content courses__course-infotitle">
                            {t("content")}
                            <span className="course-tip course-tip-medium">
                                {t("advanced-web-develop-content")}
                            </span>
                        </div>

                    </div>

                    <span className="ribbon">
                        <img className="container-languages__flag ribbon-flag" src="/russia-flag-icon.svg" alt="" />
                    </span>
                    
                </div>

                <div id="course-prog-1" className="courses__wrapper course-prog">
                    <div className="courses__course-card">
                        <div className="courses__course-title">
                            <a href="https://stepik.org/course/114165/info">
                                {t("fundamental-js")}
                            </a>
                        </div>
                        <div className="courses__course-infotitle">{t("author")}</div> 
                        <p>{t("mikhail-nepomnyashchiy")}</p>
                        <div className="courses__course-infotitle">{t("platform")}</div> 
                        <p>Stepik</p>
                        
                        <div className="course-open-content courses__course-infotitle">
                            {t("content")}
                            <span className="course-tip">
                                {t("fundamental-js-content")}
                            </span>
                        </div>
           
                    </div>

                    <span className="ribbon">
                        <img className="container-languages__flag ribbon-flag" src="/russia-flag-icon.svg" alt="" />
                    </span>
                
                </div>

                <div id="course-analysis-1" className="courses__wrapper course-analysis">
                    <div className="courses__course-card">
                        <div className="courses__course-title">
                            <a href="https://stepik.org/course/129/info">
                                {t("data-analysis-in-r")}
                            </a>
                        </div>
                        <div className="courses__course-infotitle">{t("author")}</div> 
                        <p>Bioinformatics Institute</p>
                        <div className="courses__course-infotitle">{t("platform")}</div> 
                        <p>Stepik</p>
                        
                        <div className="course-open-content courses__course-infotitle">
                            {t("content")}
                            <span className="course-tip course-tip-medium">
                                {t("data-analysis-in-r-content")}
                            </span>
                        </div>
                                        
                    </div>

                    <span className="ribbon">
                        <img className="container-languages__flag ribbon-flag" src="/russia-flag-icon.svg" alt="" />
                    </span>
                    
                </div>

                <div id="course-prog-2" className="courses__wrapper course-prog">
                    <div className="courses__course-card">
                        <div className="courses__course-title">
                            <a href="https://stepik.org/course/67/info">
                                {t("programming-in-python")}
                            </a>
                        </div>
                        <div className="courses__course-infotitle">{t("author")}</div> 
                        <p>Bioinformatics Institute</p>
                        <div className="courses__course-infotitle">{t("platform")}</div> 
                        <p>Stepik</p>
                        
                        <div className="course-open-content courses__course-infotitle">
                            {t("content")}
                            <span className="course-tip course-tip-small">
                                {t("python-content")}
                            </span>
                        </div>
     
                        </div>

                        
                        <span className="ribbon">
                            <img className="container-languages__flag ribbon-flag" src="/russia-flag-icon.svg" alt="" />
                        </span>
                    
                    </div>

                    <div id="course-prog-3" className="courses__wrapper course-prog">
                        <div className="courses__course-card">
                            <div className="courses__course-title">
                                <a href="https://stepik.org/course/363/info">
                                    {t("introduction-to-programming")}
                                </a>
                            </div>
                            <div className="courses__course-infotitle">{t("author")}</div> 
                            <p>{t("yandex-academy-and-hse")}</p>
                            <div className="courses__course-infotitle">{t("platform")}</div> 
                            <p>Stepik</p>
                            
                            <div className="course-open-content courses__course-infotitle">
                                {t("content")}
                                <span className="course-tip course-tip-small">
                                    {t("c-plus-content")}
                                </span>
                            </div>
         
                        </div>

                        <span className="ribbon">
                            <img className="container-languages__flag ribbon-flag" src="/russia-flag-icon.svg" alt="" />
                        </span>
                    
                    </div>

                    <div id="course-analysis-2" className="courses__wrapper course-analysis">
                        <div className="courses__course-card">
                            <div className="courses__course-title">
                                <a href="https://bonustrack.itmo.ru">
                                    {t("bonus-track")}
                                </a>
                            </div>
                            <div className="courses__course-infotitle">{t("author")}</div> 
                            <p>{t("itmo-university")}</p>
                            <div className="courses__course-infotitle">{t("platform")}</div> 
                            <p>Openedu</p>
                            
                            <div className="course-open-content courses__course-infotitle">
                                {t("content")}
                                <span className="course-tip course-tip-small">
                                    {t("bonus-track-content")}
                                </span>
                            </div>
          
                        </div>

                        <span className="ribbon">
                            <img className="container-languages__flag ribbon-flag" src="/russia-flag-icon.svg" alt="" />
                        </span>
                        
                    </div>

                    <div id="course-analysis-3" className="courses__wrapper course-analysis">
                        <div className="courses__course-card">
                            <div className="courses__course-title">
                                <a href="https://stepik.org/course/63054/info">
                                    {t("interactive-sql")}
                                </a>
                            </div>
                            <div className="courses__course-infotitle">{t("author")}</div> 
                            <p>{t("far-eastern-federal-uni")}</p>
                            <div className="courses__course-infotitle">{t("platform")}</div> 
                            <p>Stepik</p>
                            
                            <div className="course-open-content courses__course-infotitle">
                                {t("content")}
                                <span className="course-tip course-tip-small">
                                    {t("interactive-sql-content")}
                                </span>
                            </div>
          
                        </div>

                        <span className="ribbon">
                            <img className="container-languages__flag ribbon-flag" src="/russia-flag-icon.svg" alt="" />
                        </span>
                        
                    </div>
                </div>
        </section>
    </>
  )
}

export default Courses;