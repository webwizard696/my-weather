import './header.css';
import sun from '../public/sun.png';
import moon from '../public/moon.png';
import { useState, useEffect } from 'react';
import { GiHamburgerMenu } from 'react-icons/gi';
import { FaTelegram, FaInstagram, FaGithub, FaPhone } from 'react-icons/fa';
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
    const setIcon = isDay ? sun : moon;

    const [isOpen, open] = useState(false);
    const menu = () => {
        open(!isOpen);
    }


    return(
        <>
        <header className="w-full h-12.5 md:h-15 lg:h-15 m-0 p-3 bg-blue-400 shadow[4px_1px_30px_#00BFFF] z-[1000] flex items-center justify-between fixed" >
                <div className="w-11 h-full items-center justify-center flex">
                    <img src={setIcon} alt={isDay ? 'sun' : 'moon'} className="w-full h-full"/>
                </div>
                <p className="font-semibold text-2xl ">{formatHours12}:{formatMinutes}:{formatSeconds} {ampm}</p>
            <div className="w-[5%] h-full"><GiHamburgerMenu className="w-full h-full" onClick={menu} /></div>
        </header>

        <div className={`hidden ${isOpen ? 'show' : ''}`}>
            <div className="Column">
                <div className="iconSTR">
                    <a href="https://t.me/Nrrrafj"><FaTelegram className='icon' size={60} color='#0088cc' /></a>
                    <strong>Telegram</strong>
                </div>
                <div className="iconSTR">
                    <a href="mailto:web.wizard.696@gmail.com"><BiLogoGmail className='icon' size={60} color='#f1f5f9' /></a>
                    <strong>Email</strong>
                </div>
            </div>
            <div className="Column">
                <div className="iconSTR">
                    <a href="https://github.com/webwizard696"><FaGithub className='icon' size={60} color='#a855f7' /></a>
                    <strong>Github</strong>
                </div>
                <div className="iconSTR">
                    <a href="http://instagram.com/hamze1010100011"><FaInstagram className='icon' size={60} color='#fbbf24' /></a>
                    <strong>Instagram</strong>
                </div>
            </div>
        <a href="tel:09968754388" className='phoneButton'>Phone number <FaPhone size={17} /></a>
        </div>
        </>
    );
}

export default Head;