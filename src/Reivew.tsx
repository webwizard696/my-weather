import './Reivew.css';

function Reivew() {
    return(
        <div className='reivew'>
            <h1>Please turn on your location or select your city manually</h1>
            <div className='groupButton'>
                <button className='styleButtomlight'>location</button>
                <button className='styleButtomDarck styleButtomlight'>your city</button>
            </div>
        </div>
    );
}

export default Reivew;