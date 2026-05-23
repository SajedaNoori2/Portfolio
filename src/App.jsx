import React from 'react';
import Navbar from './components/layout/Navbar';
import Header from './components/common/Header';
import Profile from './components/common/Profile';
import About from './components/common/About';
import Projects from './components/projects/Projects';
import Footer from './components/layout/Footer';
import ThemeToggle from './components/common/ThemeToggle';
import './styles/global.css';

function App() {
    // Data for components
    const profileData = {
        name: "Sajeda Noori",
        title: "Frontend Developer",
        photo: "#",
        bio: "Passionate web development student. I love continuously learning new technologies."
    };

    return (
        <div className="App">
            <Navbar />
            <ThemeToggle />
            <Header 
                name="Sajeda Noori" 
                welcomeMessage="Welcome to my Portfoliio! I create beautiful websites."
            />
            <Profile {...profileData} />
            <About />
            <Projects />  
            <Footer />
        </div>
    );
}

export default App;