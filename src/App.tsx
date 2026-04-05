
import NavBar from "./components/NavBar";
import './App.css';
import SectionAboutMe from './components/SectionAboutMe';
import SectionEducation from './components/SectionEducation';
import SectionWork from './components/SectionWork';
import SectionMain from './components/SectionMain';
import Footer from './components/Footer';

import { I18nextProvider } from "react-i18next";
import i18next from "i18next";
import SectionPortfolio from './components/SectionPortfolio';

function App() {

    return (
    <>
    
    <SectionMain>
    </SectionMain>
    <SectionAboutMe></SectionAboutMe>
    <SectionEducation></SectionEducation>
    <SectionWork></SectionWork>
    <SectionPortfolio></SectionPortfolio>
    <Footer></Footer>
    </>
  );
}

export default App;
