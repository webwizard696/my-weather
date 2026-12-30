import UserLocation from './UserLocation';
import YourCity from './yourCity';

function Reivew() {
    return(
        <div className="w-full h-screen bg-[#808080] mx-auto my-0 flex justify-center items-center relative bg-[url('../public/germanFlag.png')] bg-cover bg-center bg-no-repeat
        before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-screen before:bg-black/55 before:z-[1]">
            <div className="w-[90%] h-[50%] flex justify-between flex-col gap-2 p-5 mx-auto my-0 z-10 items-center">
                <h1 className="text-white text-3xl font-semibold text-center">Bitte aktiviere deinen Standort oder wähle deine Stadt manuell aus</h1>
                <div className="w-full h-[40%] flex items-center justify-between z-10 md:w-3/4 lg:w-2/5">
                    <YourCity />
                    <UserLocation />
                </div>
            </div>
        </div>
    );
}

export default Reivew;