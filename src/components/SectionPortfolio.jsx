import axios from 'axios';
import {useTranslation} from "react-i18next";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import translationRU from "../locales/ru/translation.json";
import translationEN from "../locales/en/translation.json";
import translationDE from "../locales/de/translation.json";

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

const SectionPortfolio = () => {
    const {t} = useTranslation();

    const filterSelectCase = (category) => {
        if (category === 'show-all') {
            document.getElementById("req-1").style.display = 'block';
            // document.getElementById("req-2").style.display = 'block';
            document.getElementById("models-1").style.display = 'block';
            document.getElementById("models-2").style.display = 'block';
            document.getElementById("models-3").style.display = 'block';
            document.getElementById("models-4").style.display = 'block';
            document.getElementById("models-5").style.display = 'block';
            document.getElementById("proto-1").style.display = 'block';
            document.getElementById("db-1").style.display = 'block';
        }
        if (category === 'reqs') {
            document.getElementById("req-1").style.display = 'block';
            // document.getElementById("req-2").style.display = 'block';
            document.getElementById("models-1").style.display = 'none';
            document.getElementById("models-2").style.display = 'none';
            document.getElementById("models-3").style.display = 'none';
            document.getElementById("models-4").style.display = 'none';
            document.getElementById("models-5").style.display = 'none';
            document.getElementById("proto-1").style.display = 'none';
            document.getElementById("db-1").style.display = 'none'
        } 
        if (category === 'models') {
            document.getElementById("req-1").style.display = 'none';
            // document.getElementById("req-2").style.display = 'none';
            document.getElementById("models-1").style.display = 'block';
            document.getElementById("models-2").style.display = 'block';
            document.getElementById("models-3").style.display = 'block';
            document.getElementById("models-4").style.display = 'block';
            document.getElementById("models-5").style.display = 'block';
            document.getElementById("proto-1").style.display = 'none';
            document.getElementById("db-1").style.display = 'none'
        }
        if (category === 'proto') {
            document.getElementById("req-1").style.display = 'none';
            // document.getElementById("req-2").style.display = 'none';
            document.getElementById("models-1").style.display = 'none';
            document.getElementById("models-2").style.display = 'none';
            document.getElementById("models-3").style.display = 'none';
            document.getElementById("models-4").style.display = 'none';
            document.getElementById("models-5").style.display = 'none';
            document.getElementById("proto-1").style.display = 'block';
            document.getElementById("db-1").style.display = 'none'
        }
        if (category === 'db') {
            document.getElementById("req-1").style.display = 'none';
            // document.getElementById("req-2").style.display = 'none';
            document.getElementById("models-1").style.display = 'none';
            document.getElementById("models-2").style.display = 'none';
            document.getElementById("models-3").style.display = 'none';
            document.getElementById("models-4").style.display = 'none';
            document.getElementById("models-5").style.display = 'none';
            document.getElementById("proto-1").style.display = 'none';
            document.getElementById("db-1").style.display = 'block';
        }
        // if (category === 'api') {
        //     document.getElementById("req-1").style.display = 'none';
        //     document.getElementById("models-1").style.display = 'none';
        //     document.getElementById("models-2").style.display = 'none';
        //     document.getElementById("models-3").style.display = 'none';
        //     document.getElementById("models-4").style.display = 'none';
        //     document.getElementById("models-5").style.display = 'none';
        //     document.getElementById("proto-1").style.display = 'none';
        //     document.getElementById("db-1").style.display = 'none';
        // }
    };

    const filterSelectCase2 = (category) => {
        if (category === 'show-all-case-2') {
            document.getElementById("case-2-req-1").style.display = 'block';
            document.getElementById("models-1-case-2").style.display = 'block';
            document.getElementById("models-2-case-2").style.display = 'block';
            // document.getElementById("models-3-case-2").style.display = 'block';
            document.getElementById("res-1-case-2").style.display = 'block';
            document.getElementById("res-2-case-2").style.display = 'block';
            document.getElementById("res-3-case-2").style.display = 'block';
        }
        if (category === 'reqs-case-2') {
            document.getElementById("case-2-req-1").style.display = 'block';
            document.getElementById("models-1-case-2").style.display = 'none';
            document.getElementById("models-2-case-2").style.display = 'none';
            // document.getElementById("models-3-case-2").style.display = 'none';
            document.getElementById("res-1-case-2").style.display = 'none';
            document.getElementById("res-2-case-2").style.display = 'none';
            document.getElementById("res-3-case-2").style.display = 'none';
        } 
        if (category === 'models-case-2') {
            document.getElementById("case-2-req-1").style.display = 'none';
            document.getElementById("models-1-case-2").style.display = 'block';
            document.getElementById("models-2-case-2").style.display = 'block';
            // document.getElementById("models-3-case-2").style.display = 'block';
            document.getElementById("res-1-case-2").style.display = 'none';
            document.getElementById("res-2-case-2").style.display = 'none';
            document.getElementById("res-3-case-2").style.display = 'none';
        }
        if (category === 'result-case-2') {
            document.getElementById("case-2-req-1").style.display = 'none';
            document.getElementById("models-1-case-2").style.display = 'none';
            document.getElementById("models-2-case-2").style.display = 'none';
            // document.getElementById("models-3-case-2").style.display = 'none';
            document.getElementById("res-1-case-2").style.display = 'block';
            document.getElementById("res-2-case-2").style.display = 'block';
            document.getElementById("res-3-case-2").style.display = 'block';
        }
    };

    const openModal = (el) => {
        document.getElementById(`img-${el}`).style.display = "block";
    };

    const closeModal = (el) => {
        document.getElementById(`img-${el}`).style.display = "none";
    }


  return (
    <>

{/* 
    <section id="work-experience" className="work-section">
        <p className="section__title work-section__title">{t("work-experience")}</p>

        <div className="work-experience__div">
            <div className="work-timeline work-timeline__exp">
        
            <div className="work-timeline__exp-logo">
                <a href="https://www.ozon.ru/?__rr=1&abt_att=1&origin_referer=www.google.com">
                    <img className="company-logo" src="../ozon.png" alt="" />
                </a>
            </div>
            <div className="work-timeline__exp-container">
                <h3 className="work-timeline__title work-timeline__title-exp">
                    <a href="https://ozon.tech/?__rr=1&abt_att=1">
                        Ozon.Tech
                    </a>
                </h3>
                <p className="work-timeline__label">09/2024 - {t("now")}</p>
                <div className="work-timeline__location">
                    <img className="work-timeline__location-marker" src="/icons8-place-marker-50.png" alt="" />
                    <p>{t("spb-location")}</p>
                </div>
            </div>
                
                <div className="box">
                    
                    <div className="timeline-container">
                    
                        <div className="lines">
                            <div className="dot"></div>
                            <div className="line"></div>
                            <div className="line"></div>
                        </div>
                    
                        <div className="cards">
                            <div className="card card-ozon">
                                <h4 className="card-period">... - {t("now")}</h4>
                                <div className="card-info__ozon">
                                    <img className="card-info__img" src="../system-analyst.svg" alt="system-analyst" />
                                    <p className="card-format">{t("system-analyst")}</p>
                                </div>
                                <div className="card-info__ozon">
                                    <img className="card-info__img" src="../tasks.svg" alt="system-analyst" />
                                    <p className="card-format">{t("responsibilities")}</p>
                                </div>
                            </div>
                        </div>
                    
                    </div>
                </div>
            </div>
        </div>

    </section> */}


    <section id="portfolio" className="portfolio-section">
        <p className="section__title work-section__title">{t("portfolio")}</p>
        
        <div className="portfolio-cases__buttons">
            <button id="btn-case-1" className="portfolio-case__title case-active"
                onClick={() => {
                    document.getElementById('btn-case-2').style.backgroundColor = 'rgb(241, 234, 234)';
                    document.getElementById('btn-case-2').style.border = 'solid .1rem black';
                    document.getElementById('btn-case-2').style.fontWeight = '500';
                    document.getElementById('btn-case-1').style.backgroundColor = 'var(--green-light)';
                    document.getElementById('btn-case-1').style.border = 'solid .1rem black';
                    document.getElementById('btn-case-1').style.fontWeight = '550';

                    document.getElementById('case-1').style.display = 'block';
                    document.getElementById('case-2').style.display = 'none';
                }}>
                    {t("case-1")}
            </button>

            <button id="btn-case-2" className="portfolio-case__title portfolio-case__title-case2"
                onClick={() => {
                    document.getElementById('btn-case-1').style.backgroundColor = 'rgb(241, 234, 234)';
                    document.getElementById('btn-case-1').style.border = 'solid .1rem black';
                    document.getElementById('btn-case-1').style.fontWeight = '500';
                    document.getElementById('btn-case-2').style.backgroundColor = 'var(--green-light)';
                    document.getElementById('btn-case-2').style.border = 'solid .1rem black';
                    document.getElementById('btn-case-2').style.fontWeight = '550';

                    document.getElementById('case-2').style.display = 'block';
                    document.getElementById('case-1').style.display = 'none';
                }}>
                    {t("case-2")}
            </button>
        </div>

        {/* CASE - 1 */}


        <div id="case-1" className="portfolio-case__div">
            
            <div className="portfolio-case__desc">
                <div className="portfolio-case__desc-title">{t("description")}:</div>
                <div className="portfolio-case__description">{t("portfolio-case-1-description")}</div>
            </div>

            <div className="portfolio-case__desc">
                <div className="portfolio-case__desc-title">{t("project")}:</div>
                <div className="portfolio-case__description">{t("graduation-work")}</div>
            </div>

            <div className="portfolio-case__desc">
                <div className="portfolio-case__desc-title">{t("client")}:</div>
                <div className="portfolio-case__description">ASTON</div>
            </div>

            <div className="portfolio__buttons" style={{marginTop: "3rem"}}>
                <button id="show-all" className="portfolio-filter active" 
                onClick={() => {
                    filterSelectCase('show-all');
                    document.getElementById("show-all").style.backgroundColor = "var(--green)";
                    document.getElementById("reqs").style.backgroundColor = "#666";
                    document.getElementById("models").style.backgroundColor = "#666";
                    document.getElementById("proto").style.backgroundColor = "#666";
                    document.getElementById("db").style.backgroundColor = "#666";
                }}>
                    {t("show-all")}
                </button>

                <button id="reqs" className="portfolio-filter"
                onClick={() => {
                    filterSelectCase('reqs');
                    document.getElementById("show-all").style.backgroundColor = "#666";
                    document.getElementById("reqs").style.backgroundColor = "var(--green)";
                    document.getElementById("models").style.backgroundColor = "#666";
                    document.getElementById("proto").style.backgroundColor = "#666";
                    document.getElementById("db").style.backgroundColor = "#666";
                }}>
                    {t("requirements")}
                </button>

                <button id="models" className="portfolio-filter"
                onClick={() => {
                    filterSelectCase('models');
                    document.getElementById("show-all").style.backgroundColor = "#666";
                    document.getElementById("reqs").style.backgroundColor = "#666";
                    document.getElementById("models").style.backgroundColor = "var(--green)";
                    document.getElementById("proto").style.backgroundColor = "#666";
                    document.getElementById("db").style.backgroundColor = "#666";
                }}>
                    {t("modelling-uml")}
                </button>

                <button id="proto" className="portfolio-filter"
                onClick={() => {
                    filterSelectCase('proto');
                    document.getElementById("show-all").style.backgroundColor = "#666";
                    document.getElementById("reqs").style.backgroundColor = "#666";
                    document.getElementById("models").style.backgroundColor = "#666";
                    document.getElementById("proto").style.backgroundColor = "var(--green)";
                    document.getElementById("db").style.backgroundColor = "#666";
                }}>
                    {t("prototype")}
                </button>

                <button id="db" className="portfolio-filter"
                onClick={() => {
                    filterSelectCase('db');
                    document.getElementById("show-all").style.backgroundColor = "#666";
                    document.getElementById("reqs").style.backgroundColor = "#666";
                    document.getElementById("models").style.backgroundColor = "#666";
                    document.getElementById("proto").style.backgroundColor = "#666";
                    document.getElementById("db").style.backgroundColor = "var(--green)";
                }}>
                    {t("db-design")}
                </button>
            </div>

            <div className="portfolio__tasks courses__div">

                <div id="req-1" className="container-img portfolio__tasks-card" style={{position: "relative"}}>
                    <div className="text-block">
                        <h4>{t("requirements")}</h4>
                    </div>
            
                    <div className="requirements-containers">
                        <div className="requirements__text">
                            <ul className="requirements__list">
                                <li className="requirements__item">{t("business-reqs")}</li>
                                <li className="requirements__item">{t("user-stories")}</li>
                                <li className="requirements__item">{t("acceptance-criteria")}</li>
                                <li className="requirements__item">{t("functional-reqs")}</li>
                                <li className="requirements__item">{t("nonfunctional-reqs")}</li>
                            </ul>
                        </div>

                        <button className="portfolio-btn__russian">
                            <a className="" href="/Requirements-RUS.pdf" download>
                                <img className="container-languages__flag flag-portfolio" src="/russia-flag-icon.svg" alt="" />
                                <img className="portfolio-img" src="/download-svgrepo-com.svg" alt="" />
                            </a>
                        </button>

                        <button className="portfolio-btn__change-language">
                            <a className="" href="/Requirements-ENG.pdf" download>
                                <img className="container-languages__flag flag-portfolio" src="/united-kingdom-flag-icon.svg" alt="" />
                                <img className="portfolio-img" src="/download-svgrepo-com.svg" alt="" />
                            </a>
                        </button>
                    </div>
                </div>

                <div id="models-1" className="container-img portfolio__tasks-card" style={{position: "relative"}}>
                    <img className="portfolio__img" src="use_case.png" alt="use_case"/>
                    <div className="text-block">
                        <h4>Use Case</h4>
                        <p>UML diagram</p>
                    </div>

                    <button className="portfolio-btn__russian" 
                    id="btn-open-modal" onClick={() => openModal(1)}>
                        <img className="container-languages__flag flag-portfolio" src="/russia-flag-icon.svg" alt="" />
                        <img className="zoomin-lang" src="../zoom-in-svgrepo-com.svg" alt="zoomin" />
                    </button>

                    <div id="img-1" className="modal-box">
                        <div className="modal-content__img"
                        style={{width: "70%", height: "55%"}}>
                            <span className="close" onClick={() => closeModal(1)}>&times;</span>
                            <img className="portfolio__img-modal" style={{maxWidth: "85rem"}} src="use_case.png" alt="use_case"/>
                        </div>
                    </div>

                    <button className="portfolio-btn__change-language" 
                    id="btn-open-modal" onClick={() => openModal(6)}>
                        <img className="container-languages__flag flag-portfolio" src="/united-kingdom-flag-icon.svg" alt="" />
                        <img className="zoomin-lang" src="../zoom-in-svgrepo-com.svg" alt="zoomin" />
                    </button>

                    <div id="img-6" className="modal-box">
                        <div className="modal-content__img"
                        style={{width: "70%", height: "55%"}}>
                            <span className="close" onClick={() => closeModal(6)}>&times;</span>
                            <img className="portfolio__img-modal" style={{maxWidth: "85rem"}} src="c1-use_case-eng.png" alt="use_case"/>
                        </div>
                    </div>
                </div>

                <div id="models-2" className="container-img portfolio__tasks-card" style={{position: "relative"}}>
                    <img className="portfolio__img" src="class.png" alt="class"/>
                    <div className="text-block">
                        <h4>Class</h4>
                        <p>UML diagram</p>
                    </div>

                    <button className="portfolio-btn__russian" 
                    id="btn-open-modal" onClick={() => openModal(2)}>
                        <img className="container-languages__flag flag-portfolio" src="/russia-flag-icon.svg" alt="" />
                        <img className="zoomin-lang" src="../zoom-in-svgrepo-com.svg" alt="zoomin" />
                    </button>

                    <div id="img-2" className="modal-box">
                        <div className="modal-content__img">
                            <span className="close" onClick={() => closeModal(2)}>&times;</span>
                            <img className="portfolio__img-modal" src="class.png" alt="class"/>
                        </div>
                    </div>

                    <button className="portfolio-btn__change-language" 
                    id="btn-open-modal" onClick={() => openModal(7)}>
                        <img className="container-languages__flag flag-portfolio" src="/united-kingdom-flag-icon.svg" alt="" />
                        <img className="zoomin-lang" src="../zoom-in-svgrepo-com.svg" alt="zoomin" />
                    </button>

                    <div id="img-7" className="modal-box">
                        <div className="modal-content__img"
                        style={{width: "70%", height: "55%"}}>
                            <span className="close" onClick={() => closeModal(7)}>&times;</span>
                            <img className="portfolio__img-modal" src="c1-class-eng.png" alt="class"/>
                        </div>
                    </div>
                    
                </div>

                <div id="models-3" className="container-img portfolio__tasks-card" style={{position: "relative"}}>
                    <img className="portfolio__img" src="activity.png" alt="activity"/>
                    <div className="text-block">
                        <h4>Activity</h4>
                        <p>UML diagram</p>
                    </div>

                    <button className="portfolio-btn__russian" 
                    id="btn-open-modal" onClick={() => openModal(3)}>
                        <img className="container-languages__flag flag-portfolio" src="/russia-flag-icon.svg" alt="" />
                        <img className="zoomin-lang" src="../zoom-in-svgrepo-com.svg" alt="zoomin" />
                    </button>

                    <div id="img-3" className="modal-box">
                        <div className="modal-content__img">
                            <span className="close" onClick={() => closeModal(3)}>&times;</span>
                            <img className="portfolio__img-modal" src="activity.png" alt="activity"/>
                        </div>
                    </div>

                    <button className="portfolio-btn__change-language" 
                    id="btn-open-modal" onClick={() => openModal(8)}>
                        <img className="container-languages__flag flag-portfolio" src="/united-kingdom-flag-icon.svg" alt="" />
                        <img className="zoomin-lang" src="../zoom-in-svgrepo-com.svg" alt="zoomin" />
                    </button>

                    <div id="img-8" className="modal-box">
                        <div className="modal-content__img"
                        style={{width: "70%", height: "55%"}}>
                            <span className="close" onClick={() => closeModal(8)}>&times;</span>
                            <img className="portfolio__img-modal" src="c1-activity-eng.png" alt="activity"/>
                        </div>
                    </div>
                    
                </div>

                <div id="models-4" className="container-img portfolio__tasks-card" style={{position: "relative"}}>
                    <img className="portfolio__img" src="sequence.png" alt="sequence"/>
                    <div className="text-block">
                        <h4>Sequence</h4>
                        <p>UML diagram</p>
                    </div>
                    
                    <button className="portfolio-btn__russian" 
                    id="btn-open-modal" onClick={() => openModal(4)}>
                        <img className="container-languages__flag flag-portfolio" src="/russia-flag-icon.svg" alt="" />
                        <img className="zoomin-lang" src="../zoom-in-svgrepo-com.svg" alt="zoomin" />
                    </button>

                    <div id="img-4" className="modal-box">
                        <div className="modal-content__img"
                        style={{width: "70%", height: "55%"}}>
                            <span className="close" onClick={() => closeModal(4)}>&times;</span>
                            <img className="portfolio__img-modal" src="sequence.png" alt="sequence"/>
                        </div>
                    </div>

                    <button className="portfolio-btn__change-language" 
                    id="btn-open-modal" onClick={() => openModal(9)}>
                        <img className="container-languages__flag flag-portfolio" src="/united-kingdom-flag-icon.svg" alt="" />
                        <img className="zoomin-lang" src="../zoom-in-svgrepo-com.svg" alt="zoomin" />
                    </button>

                    <div id="img-9" className="modal-box">
                        <div className="modal-content__img"
                        style={{width: "70%", height: "55%"}}>
                            <span className="close" onClick={() => closeModal(9)}>&times;</span>
                            <img className="portfolio__img-modal" src="c1-sequence-eng.png" alt="sequence"/>
                        </div>
                    </div>

                </div>
            
                <div id="models-5" className="container-img portfolio__tasks-card" style={{position: "relative"}}>
                    <img className="portfolio__img" src="state.png" alt="state"/>
                    <div className="text-block">
                        <h4>State Machine</h4>
                        <p>UML diagram</p>
                    </div>
                    
                    <button className="portfolio-btn__russian" 
                    id="btn-open-modal" onClick={() => openModal(5)}>
                        <img className="container-languages__flag flag-portfolio" src="/russia-flag-icon.svg" alt="" />
                        <img className="zoomin-lang" src="../zoom-in-svgrepo-com.svg" alt="zoomin" />
                    </button>

                    <div id="img-5" className="modal-box">
                        <div className="modal-content__img"
                        style={{width: "70%", height: "55%"}}>
                            <span className="close" onClick={() => closeModal(5)}>&times;</span>
                            <img className="portfolio__img-modal" src="state.png" alt="state"/>
                        </div>
                    </div>

                    <button className="portfolio-btn__change-language" 
                    id="btn-open-modal" onClick={() => openModal(10)}>
                        <img className="container-languages__flag flag-portfolio" src="/united-kingdom-flag-icon.svg" alt="" />
                        <img className="zoomin-lang" src="../zoom-in-svgrepo-com.svg" alt="zoomin" />
                    </button>

                    <div id="img-10" className="modal-box">
                        <div className="modal-content__img"
                        style={{width: "70%", height: "55%"}}>
                            <span className="close" onClick={() => closeModal(10)}>&times;</span>
                            <img className="portfolio__img-modal" src="c1-state-eng.png" alt="state"/>
                        </div>
                    </div>
                </div>

                <div id="db-1" className="container-img portfolio__tasks-card" style={{position: "relative"}}>
                    <img className="portfolio__img" src="Lecture6-DB-eng.drawio.png" alt="database"/>
                    <div className="text-block">
                        <h4>{t("db-design")}</h4>
                    </div>
                    
                    <img className="portfolio__img-zoomin" 
                    id="btn-open-modal" onClick={() => openModal(11)}
                    src="../zoom-in-svgrepo-com.svg" 
                    alt="zoomin" />

                    <div id="img-11" className="modal-box">
                        <div className="modal-content__img">
                            <span className="close" onClick={() => closeModal(11)}>&times;</span>
                            <img className="portfolio__img-modal" src="Lecture6-DB-eng.drawio.png" alt="database"/>
                        </div>
                    </div>
                </div>

                <div id="proto-1" className="container-img portfolio__tasks-card" style={{position: "relative"}}>
                    <img className="portfolio__img" src="prototype.drawio.png" alt="prototype"/>
                    <div className="text-block">
                        <h4>{t("prototype")}</h4>
                    </div>
                    
                    <img className="portfolio__img-zoomin" 
                    id="btn-open-modal" onClick={() => openModal(12)}
                    src="../zoom-in-svgrepo-com.svg" 
                    alt="zoomin" />

                    <div id="img-12" className="modal-box">
                        <div className="modal-content__img">
                            <span className="close" onClick={() => closeModal(12)}>&times;</span>
                            <img className="portfolio__img-modal" 
                            style={{maxWidth: "90rem", maxHeight: "50rem"}}
                            src="prototype.drawio.png" 
                            alt="prototype"/>
                        </div>
                    </div>

                    <div className="portfolio-download__doc">
                        
                        <a className="" href="/proto_description.pdf" download>
                            <p className="portfolio-download__title">Описание прототипа</p>
                            <img className="portfolio__download-img" src="/download-svgrepo-com.svg" alt="" />
                        </a>
                    </div>
                </div>


            </div>
            


        </div>


        {/* CASE - 2 */}


        <div id="case-2" className="portfolio-case__div">

            <div className="portfolio-case__desc">
                <div className="portfolio-case__desc-title">{t("description")}:</div>
                <div className="portfolio-case__description">{t("portfolio-case-2-description")}</div>
            </div>

            <div className="portfolio-case__desc">
                <div className="portfolio-case__desc-title">{t("project")}:</div>
                <div className="portfolio-case__description">{t("graduation-work")}</div>
            </div>

            <div className="portfolio-case__desc">
                <div className="portfolio-case__desc-title">{t("client")}:</div>
                <div className="portfolio-case__description">{t("ITMO-uni")}</div>
            </div>

            <div className="portfolio__buttons" style={{marginTop: "3rem"}}>
                <button id="show-all-case-2" className="portfolio-filter active" 
                onClick={() => {
                    filterSelectCase2('show-all-case-2');
                    document.getElementById("show-all-case-2").style.backgroundColor = "var(--green)";
                    document.getElementById("reqs-case-2").style.backgroundColor = "#666";
                    document.getElementById("models-case-2").style.backgroundColor = "#666";
                    document.getElementById("result-case-2").style.backgroundColor = "#666";
                }}>
                    {t("show-all")}
                </button>

                <button id="reqs-case-2" className="portfolio-filter"
                onClick={() => {
                    filterSelectCase2('reqs-case-2');
                    document.getElementById("show-all-case-2").style.backgroundColor = "#666";
                    document.getElementById("reqs-case-2").style.backgroundColor = "var(--green)";
                    document.getElementById("models-case-2").style.backgroundColor = "#666";
                    document.getElementById("result-case-2").style.backgroundColor = "#666";
                }}>
                    {t("requirements")}
                </button>

                <button id="models-case-2" className="portfolio-filter"
                onClick={() => {
                    filterSelectCase2('models-case-2');
                    document.getElementById("show-all-case-2").style.backgroundColor = "#666";
                    document.getElementById("reqs-case-2").style.backgroundColor = "#666";
                    document.getElementById("models-case-2").style.backgroundColor = "var(--green)";
                    document.getElementById("result-case-2").style.backgroundColor = "#666";
                }}>
                    {t("modelling-uml")}
                </button>

                <button id="result-case-2" className="portfolio-filter"
                onClick={() => {
                    filterSelectCase2('result-case-2');
                    document.getElementById("show-all-case-2").style.backgroundColor = "#666";
                    document.getElementById("reqs-case-2").style.backgroundColor = "#666";
                    document.getElementById("models-case-2").style.backgroundColor = "#666";
                    document.getElementById("result-case-2").style.backgroundColor = "var(--green)";
                }}>
                    {t("demonstration")}
                </button>

            </div>

            <div className="portfolio__tasks courses__div">

                <div id="case-2-req-1" className="container-img portfolio__tasks-card" style={{position: "relative"}}>
                    <div className="text-block">
                        <h4>{t("requirements")}</h4>
                    </div>
            
                    <div className="requirements-containers">
                        <div className="requirements__text">
                            <ul className="requirements__list">
                                <li className="requirements__item">{t("business-reqs")}</li>
                                <li className="requirements__item">{t("user-stories")}</li>
                                <li className="requirements__item">{t("acceptance-criteria")}</li>
                                {/* <li className="requirements__item">{t("functional-reqs")}</li> */}
                                <li className="requirements__item">{t("nonfunctional-reqs")}</li>
                            </ul>
                        </div>

                        <button className="portfolio-btn__russian">
                            <a className="" href="/Требования-вкр.pdf" download>
                                <img className="container-languages__flag flag-portfolio" src="/russia-flag-icon.svg" alt="" />
                                <img className="portfolio-img" src="/download-svgrepo-com.svg" alt="" />
                            </a>
                        </button>

                        <button className="portfolio-btn__change-language">
                            <a className="" href="/Requirements-vkr.pdf" download>
                                <img className="container-languages__flag flag-portfolio" src="/united-kingdom-flag-icon.svg" alt="" />
                                <img className="portfolio-img" src="/download-svgrepo-com.svg" alt="" />
                            </a>
                        </button>
                    </div>
                </div>

                <div id="models-1-case-2" className="container-img portfolio__tasks-card" style={{position: "relative"}}>
                    <img className="portfolio__img"
                    style={{marginTop: "8rem"}} src="../c2-use_case.png" alt="use_case"/>
                    <div className="text-block">
                        <h4>Use Case</h4>
                        <p>UML diagram</p>
                    </div>

                    <button className="portfolio-btn__russian"
                    
                    id="btn-open-modal" onClick={() => openModal(21)}>
                        <img className="container-languages__flag flag-portfolio" src="/russia-flag-icon.svg" alt="" />
                        <img className="zoomin-lang" src="../zoom-in-svgrepo-com.svg" alt="zoomin" />
                    </button>

                    <div id="img-21" className="modal-box">
                        <div className="modal-content__img"
                        style={{width: "70%", height: "55%"}}>
                            <span className="close" onClick={() => closeModal(21)}>&times;</span>
                            <img className="portfolio__img-modal" style={{maxWidth: "85rem"}} src="../c2-use_case.png" alt="use_case"/>
                        </div>
                    </div>

                    <button className="portfolio-btn__change-language"
                    
                    id="btn-open-modal" onClick={() => openModal(22)}>
                        <img className="container-languages__flag flag-portfolio" src="/united-kingdom-flag-icon.svg" alt="" />
                        <img className="zoomin-lang" src="../zoom-in-svgrepo-com.svg" alt="zoomin" />
                    </button>

                    <div id="img-22" className="modal-box">
                        <div className="modal-content__img"
                        style={{width: "70%", height: "55%"}}>
                            <span className="close" onClick={() => closeModal(22)}>&times;</span>
                            <img className="portfolio__img-modal" style={{maxWidth: "85rem"}} src="../c2-use_case-eng.png" alt="use_case"/>
                        </div>
                    </div>
                </div>

                <div id="models-2-case-2" className="container-img portfolio__tasks-card" style={{position: "relative"}}>
                    <img className="portfolio__img" src="c2-activity.png" alt="activity"/>
                    <div className="text-block">
                        <h4>Activity</h4>
                        <p>UML diagram</p>
                    </div>

                    <button className="portfolio-btn__russian" 
                    style={{top: "33rem"}}
                    id="btn-open-modal" onClick={() => openModal(23)}>
                        <img className="container-languages__flag flag-portfolio" src="/russia-flag-icon.svg" alt="" />
                        <img className="zoomin-lang" src="../zoom-in-svgrepo-com.svg" alt="zoomin" />
                    </button>

                    <div id="img-23" className="modal-box">
                        <div className="modal-content__img"
                        style={{width: "70%", height: "55%"}}>
                            <span className="close" onClick={() => closeModal(23)}>&times;</span>
                            <img className="portfolio__img-modal" style={{maxWidth: "85rem"}} src="../c2-activity.png" alt="activity"/>
                        </div>
                    </div>

                    <button className="portfolio-btn__change-language" 
                    style={{top: "33rem"}}
                    id="btn-open-modal" onClick={() => openModal(24)}>
                        <img className="container-languages__flag flag-portfolio" src="/united-kingdom-flag-icon.svg" alt="" />
                        <img className="zoomin-lang" src="../zoom-in-svgrepo-com.svg" alt="zoomin" />
                    </button>

                    <div id="img-24" className="modal-box">
                        <div className="modal-content__img"
                        style={{width: "70%", height: "55%"}}>
                            <span className="close" onClick={() => closeModal(24)}>&times;</span>
                            <img className="portfolio__img-modal" style={{maxWidth: "85rem"}} src="../c2-activity-eng.png" alt="activity"/>
                        </div>
                    </div>
                </div>


                <div id="res-1-case-2" className="container-img portfolio__tasks-card" style={{position: "relative"}}>
                    <img className="portfolio__img" src="../cathedrals-page.png" alt="cathedrals-page"/>
                    <div className="text-block">
                        <h4>{t("cathedrals-page")}</h4>
                    </div>
                </div>

                <div id="res-2-case-2" className="container-img portfolio__tasks-card" style={{position: "relative"}}>
                    <img className="portfolio__img" src="../fav-page.png" alt="fav-page"/>
                    <div className="text-block">
                        <h4>{t("fav-page")}</h4>
                    </div>
                </div>

                <div id="res-3-case-2" className="container-img portfolio__tasks-card" style={{position: "relative"}}>
                    <img className="portfolio__img" src="../route-page.png" alt="route-page"/>
                    <div className="text-block">
                        <h4>{t("route-page")}</h4>
                    </div>
                </div>

            </div>

        </div>

    </section>
    </>
  )
}

export default SectionPortfolio;