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
                <div>
                    <p>Sie sind in <strong>{data.city}</strong>.</p>
                    <p>Land: {data.countryName}</p>
                </div>
            )}
        </>
    );
}

export default UserLocation;