import './UserLocation.css';
import { useGeoLocation } from '@bigdatacloudapi/react-reverse-geocode-client';

interface typeData {
    city? : string;
    countryName? : string;
}

function UserLocation() {
    const { data, loading, error, refresh } = useGeoLocation<typeData>({ 
        manual: true,
        language: 'de' 
    });

    return (
        <>
            <button onClick={refresh} disabled={loading} className='styleButtomLight'>
                {loading ? 'Wird gesucht...' : '📍 Standort finden'}
            </button>

            {error && <p>Fehler: {error}</p>}

            {data && (
                <div className='popup'>
                    <div className='boxP'>  
                        <p>Sie befinden sich in der Stadt {data.city}</p>
                        <p>im Land {data.countryName}</p>
                    </div>
                    <div className='jaOrNein'>
                        <button className='ja nein'>Nein</button>
                        <button className='ja'>Ja</button>
                    </div>
                </div>
            )}
        </>
    );
}

export default UserLocation;