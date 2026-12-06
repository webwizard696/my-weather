import './header.css';
import sun from '../public/sun.png';

function Head() {
    return(
        <header>
            <div className="imgAndClock">
                <div className="moonAndSun">
                    <img src={sun} alt="Icon sun" />
                </div>
                <p>h : m : s pm/am</p>
            </div>
        </header>
    );
}

export default Head;