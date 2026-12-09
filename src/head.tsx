import './header.css';
import sun from '../public/sun.png';
import moon from '../public/moon.png';
import { useState, useEffect } from 'react';
import { GiHamburgerMenu } from 'react-icons/gi';
import { FaTelegram, FaInstagram, FaGithub } from 'react-icons/fa';
import { BiLogoGmail } from 'react-icons/bi';

function Head() {
    const [currentTime, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(()=> { setTime(new Date()); }, 1000);
        return ()=> clearInterval(timer);
    }, []);

    const hours = currentTime.getHours();
    const minutes = currentTime.getMinutes();
    const seconds = currentTime.getSeconds();

    const formatMinutes = minutes.toString().padStart(2, '0');
    const formatSeconds = seconds.toString().padStart(2, '0');

    const ampm = hours >= 12 ? 'PM' : 'AM';
    const hours12 = hours % 12 || 12;
    const formatHours12 = hours12.toString().padStart(2, '0');

    const isDay = hours >= 6 && hours < 18;
    const setIcon = isDay ? moon : sun;

    const [isOpen, open] = useState(false);
    const menu = () => {
        open(!isOpen);
    }


    return(
        <>
        <header>
            <div className="imgAndClock">
                <div className="moonAndSun">
                    <img src={setIcon} alt={isDay ? 'sun' : 'moon'} />
                </div>
                <p className='clock'>{formatHours12}:{formatMinutes}:{formatSeconds} {ampm}</p>
            </div>
            <div className="hamburger"><GiHamburgerMenu className='hamburgerIcon' size={24} onClick={menu} /></div>
        </header>

        <div className={`hidden ${isOpen ? 'show' : ''}`}>
        <ul>
            <div className='ContactUs'>
                <p>Contact us</p>
            </div>
            <div className='icon'>
                    <li><a href="https://t.me/Nrrrafj"><FaTelegram className='icon' size={35} /><strong>Telegram</strong></a></li>
                    <li><a href="mailto:web.wizard.696@gmail.com"><BiLogoGmail className='icon' size={35} /><strong>Email</strong></a></li>
                    <li><a href="https://github.com/webwizard696"><FaGithub className='icon' size={35} /><strong>Github</strong></a></li>
                    <li><a href="http://instagram.com/hamze1010100011"><FaInstagram className='icon' size={35} /><strong>Instagram</strong></a></li>
            </div>
        </ul>
        </div>
        </>
    );
}

export default Head;