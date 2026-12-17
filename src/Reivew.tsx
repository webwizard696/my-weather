import './Reivew.css';
import UserLocation from './UserLocation';
import YourCity from './yourCity';

function Reivew() {
    return(
        <div className='reivew'>
            <div className="boxFlex">
                <h1>Bitte aktiviere deinen Standort oder wähle deine Stadt manuell aus</h1>
                <div className='groupButton'>
                    <YourCity />
                    <UserLocation />
                </div>
            </div>
        </div>
    );
}

export default Reivew;