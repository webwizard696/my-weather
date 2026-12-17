import './yourCity.css';
import { useState } from 'react';

function YourCity() {

const [showCity, setShowCity] = useState(false);

const reload = () => {
    setShowCity(true);
};

    return (
        <>
            <button type="button" onClick={() => setShowCity(true)} className="styleButtomDarck">Dein Platz</button>

            { showCity &&
                <div>
                    <p>000</p>
                </div>
            }
        </>
    );
}

export default YourCity;