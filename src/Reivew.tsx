import './Reivew.css';
import UserLocation from './UserLocation';

function Reivew() {
    return(
        <div className='reivew'>
            <div className="boxFlex">
                <h1>Please turn on your location or select your city manually</h1>
                <div className='groupButton'>
                    <button className='styleButtomDarck'>your city</button>
                    <UserLocation />
                </div>
            </div>
        </div>
    );
}

export default Reivew;