import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PageMain from './Components/PageMain';
import Contact from './Components/Contact';
import ExperiencePage from './Components/ExperiencePage';
import ProjectsPage from './Components/ProjectsPage';

const RouterComponent = () => {
    return(
        <BrowserRouter>
             <Routes>
                <Route path='/' element={<PageMain/>}/>
                <Route path='/contact' element={<Contact/> } />
                <Route path='/experiencia' element={<ExperiencePage/> } />
                <Route path='/proyectos' element={<ProjectsPage/> } />
                <Route path='*' element={<Navigate to='/' replace />} />
             </Routes>
        </BrowserRouter>
    )
}

export default RouterComponent;
