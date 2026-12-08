import './header.css';
import sun from '../public/sun.png';
import moon from '../public/moon.png';
import { useState, useEffect } from 'react';

function Head() {
    const [currentTime, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(()=> { setTime(new Date()); }, 1000);
        return ()=> clearInterval(timer);
    }, []);

    const hours = currentTime.getHours();
    const minutes = currentTime.getMinutes();
    const seconds = currentTime.getSeconds();

    const formatHours = hours.toString().padStart(2, '0');
    const formatMinutes = minutes.toString().padStart(2, '0');
    const formatSeconds = seconds.toString().padStart(2, '0');

    const ampm = hours >= 12 ? 'PM' : 'AM';
    const hours12 = hours % 12 || 12;
    const formatHours12 = hours12.toString().padStart(2, '0');

    return(
        <header>
            <div className="imgAndClock">
                <div className="moonAndSun">
                    <img src={sun} alt="sun" />
                </div>
                <p className='clock'>{formatHours12}:{formatMinutes}:{formatSeconds} {ampm}</p>
            </div>
        </header>
    );
}

export default Head;