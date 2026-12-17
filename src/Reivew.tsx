import './Reivew.css';
import UserLocation from './UserLocation';

function Reivew() {
    return(
        <div className='reivew'>
            <div className="boxFlex">
                <h1>Bitte aktiviere deinen Standort oder wähle deine Stadt manuell aus</h1>
                <div className='groupButton'>
                    <button className='styleButtomDarck'>Dein Platz</button>
                    <UserLocation />
                </div>
            </div>
        </div>
    );
}

export default Reivew;