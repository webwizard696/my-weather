import './header.css';
import sun from '../public/sun.png';

function Head() {
    return(
        <header>
            <div className="moonAndSun">
                <img src={sun} alt="Icon sun" />
            </div>
        </header>
    );
}

export default Head;