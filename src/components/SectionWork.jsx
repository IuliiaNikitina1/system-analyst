import axios from 'axios';
import { useState } from 'react';
import {useTranslation} from "react-i18next";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import translationRU from "../locales/ru/translation.json";
import translationEN from "../locales/en/translation.json";
import translationDE from "../locales/de/translation.json";
import Projects from './Projects';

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

const SectionWork = () => {

    const {t} = useTranslation();

    const [elems, setElems] = useState(Projects);

    const filterSelect = (category) => {
        setElems(
            Projects.filter((categ) => categ.category === category)
        )
    };

    const selectAll = document.getElementById("all");
    const selectBPMN = document.getElementById("bpmn");
    const selectDocs = document.getElementById("docs");

    const openWorkInfo = (e) => {
        document.getElementById(`show-info-${e}`).style.display = "block";
    };

    const closeWorkInfo = (e) => {
        document.getElementById(`show-info-${e}`).style.display = "none";
        console.log(e);
    }

    return (
    <>
    <section id="work" className="container projects-section">
        <p className="section__title work-section__title">{t("work-experience")}</p>

        <ol class="timeline-work">
            <li class="timeline-work-item">
                <div class="dot" aria-hidden="true"></div>
                <time class="when">12 / 2024 — {t("now")}</time>
                <article class="card">
                    <h3 class="role">{t("it-administrator")}</h3>
                    <span class="company company-link-decoration"><a class="company-link" href="https://www.fullhouse-it.de/">Fullhouse IT-Services AG</a></span>
                    <p class="meta">{t("geretsried-location")} · {t("hybrid")}</p>

                    <p class="general-desc">{t("exp-fullhouse-general")}</p>

   
                    <div class="responsibilities">
                        <h4>{t("key-responsibilities")}</h4>
                        <ul>
                            {/* My tasks */}
                            <li>{t("exp-fullhouse-task-1")}</li>
                            <li>{t("exp-fullhouse-task-2")}</li>
                            <li>{t("exp-fullhouse-task-3")}</li>
                            <li>{t("exp-fullhouse-task-4")}</li>
                            <li>{t("exp-fullhouse-task-5")}</li>
                            <li>{t("exp-fullhouse-task-6")}</li>
                        </ul>
                    </div>

                    <div class="achievements">
                        <h4>{t("key-achievements")}</h4>
                        <ul>
                            <li><strong>{t("developed")}</strong> {t("exp-fullhouse-ach-1-1")} <strong>{t("accelerated")}</strong> {t("exp-fullhouse-ach-1-2")}</li>
                            <li><strong>{t("expanded")}</strong> {t("exp-fullhouse-ach-2-1")} <strong>{t("reduced")}</strong> {t("exp-fullhouse-ach-2-2")}</li>
                            <li><strong>{t("automated")}</strong>{t("exp-fullhouse-ach-3")}</li>
                            {/* <li><strong>Сократила</strong> время отклика на инциденты за счет внедрения новой системы мониторинга.</li>
                            <li><strong>Автоматизировала</strong> процесс резервного копирования, что сэкономило <strong>10 часов работы</strong> в месяц.</li> */}
                        </ul>
                    </div>

                    <div class="stack" aria-label="Технологии">WithSecure · MS Office · SonicWall · Riverbird · TeamViewer</div>
                </article>
                {/* <span className="ribbon ribbon-exp">
                        {t("1-year-3-months")}
                </span> */}
            </li>

            <li class="timeline-work-item">
                <div class="dot" aria-hidden="true"></div>
                <time class="when">10 / 2024 - 04 / 2025</time>
                <article class="card">
                    <h3 class="role">{t("system-analyst")}</h3>
                    <span class="company company-link-decoration"><a class="company-link" href="https://museen.nuernberg.de/spielearchiv/">Deutsches Spielarchiv</a></span>
                    <p class="meta">{t("THN-location")} · {t("hybrid")}</p>

                    <p class="general-desc">{t("exp-spielarchiv-general-1")} <strong>{t("digitalization")}</strong> {t("exp-spielarchiv-general-2")} <strong>{t("deutsches-spielarchiv")}</strong> {t("exp-spielarchiv-general-3")} <strong>{t("science-night")}</strong> {t("exp-spielarchiv-general-4")}</p>

   
                    <div class="responsibilities">
                        <h4>{t("key-responsibilities")}</h4>
                        <ul>
                            <li>{t("exp-spielarchiv-task-1-1")} <strong>{t("analysis")}</strong> {t("exp-spielarchiv-task-1-2")} <strong>{t("exp-spielarchiv-task-1-3")}</strong></li>
                            <li><strong>{t("exp-spielarchiv-task-2-1")}</strong> {t("exp-spielarchiv-task-2-2")} <strong>{t("exp-spielarchiv-task-2-3")}</strong></li>
                            <li>{t("exp-spielarchiv-task-3-1")} <strong>{t("exp-spielarchiv-task-3-2")}</strong></li>
                            <li>{t("exp-spielarchiv-task-4-1")} <strong>{t("exp-spielarchiv-task-4-2")}</strong> {t("exp-spielarchiv-task-4-3")} </li>
                        </ul>
                    </div>

                    <div class="stack"> Jira · Confluence · SQL · UML · Git · Scrum · Sprints</div>
                </article>
                {/* <span className="ribbon ribbon-exp">
                        {t("7-months")}
                </span> */}
            </li>

            <li class="timeline-work-item">
                <div class="dot" aria-hidden="true"></div>
                <time class="when">06 / 2024 - 09 / 2024</time>
                <article class="card">
                    <h3 class="role">{t("system-analyst")}</h3>
                    <span class="company company-link-decoration"><a class="company-link" href="https://astondevs.ru/">ASTON</a></span>
                    <p class="meta">{t("spb-location")} · {t("online")}</p>
                    
                    <p class="general-desc">{t("exp-aston-general")}</p>

   
                    <div class="responsibilities">
                        <h4>{t("key-responsibilities")}</h4>
                        <ul>
                            <li>{t("exp-spielarchiv-task-1-1")} <strong>{t("analysis")}</strong> {t("exp-spielarchiv-task-1-2")} <strong>{t("exp-spielarchiv-task-1-3")}</strong></li>
                            <li>{t("exp-aston-task-2-1")} <strong>{t("prototype-exp")}</strong> {t("exp-aston-task-2-2")}</li>
                            <li>{t("exp-aston-task-3-1")} <strong>{t("db")}</strong> {t("exp-aston-task-3-2")}</li>
                            <li>{t("exp-aston-task-4-1")} <strong>{t("api-integrations")}</strong> {t("exp-aston-task-4-2")}</li>
                            <li><strong>{t("creating")}</strong> {t("exp-aston-task-5")}</li>
                        </ul>
                    </div>

                    <div class="stack">UML · PlantUML · {t("databases")} · BPMN · SQL · API</div>
                </article>
                {/* <span className="ribbon ribbon-exp">
                        {t("3-months")}
                </span> */}
            </li>

        </ol>
        
        </section>
    </>
  )
}

export default SectionWork;