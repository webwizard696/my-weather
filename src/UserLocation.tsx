import './UserLocation.css';
import { useGeoLocation } from '@bigdatacloudapi/react-reverse-geocode-client';
import { useState } from 'react';

function UserLocation() {
    const { data, loading, error, refresh } = useGeoLocation({ 
        manual: true,
        language: 'de' 
    });

    const [showError, setShowError] = useState(true);

    const RefreshLoding = () => {
    setShowError(true);
    refresh();
    };

    return (
        <>
            <button onClick={RefreshLoding} disabled={loading} className="w-2/5 bg-white h-12 rounded-xl shadow-[0_0_28px_#000] font-medium text-[20px]">
                {loading ? 'Wird gesucht...' : 'Standort finden'}
            </button>

            {error && showError && (
                <div className='popup errorBlack'>
                    <p className='errorP'>{error}</p>
                    <button className='ja ok' onClick={() => setShowError(false)}>OK</button>
                </div>
            )}

            {data && showError && (
                <div className='popup'>
                    <div className='boxP'>  
                        <p>Sie befinden sich in der Stadt {data.city}</p>
                        <p>im Land {data.countryName}</p>
                    </div>
                    <div className='jaOrNein'>
                        <button className='ja nein' onClick={() => setShowError(false)}>Nein</button>
                        <button className='ja' onClick={() => setShowError(false)}>Ja</button>
                    </div>
                </div>
            )}
        </>
    );
}

export default UserLocation;