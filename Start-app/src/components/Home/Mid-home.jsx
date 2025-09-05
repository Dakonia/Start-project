import './css/home-mid.css';
import logo from './media/logomid.gif'
import { Link } from 'react-router-dom';
import Lottie from "lottie-react";
import baner from './media/banner.json';

function HomeMid() {
    return (
        <Link to='/moods'>
        <div className="home-container">
            <Lottie 
                animationData={baner} 
                loop={true} 
                className="home-background"
            />
            <div className="home-content">
                <img className="logo-img" src={logo} alt="Logo" />
                <div className="text-start-logo">
                    Поиск фильма — не задача, а удовольствие
                </div>
            </div>
        </div>
        </Link>
    );
}

export default HomeMid;