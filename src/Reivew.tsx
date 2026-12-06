import './Reivew.css';

function Reivew() {
    return(
        <div className='reivew'>
            <div className="boxFlex">
                <h1>Please turn on your location or select your city manually</h1>
                <div className='groupButton'>
                    <button className='styleButtomDarck styleButtomlight'>your city</button>
                    <button className='styleButtomlight'>location</button>
                </div>
            </div>
        </div>
    );
}

export default Reivew;