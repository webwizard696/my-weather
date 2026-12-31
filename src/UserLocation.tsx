import { useGeoLocation } from '@bigdatacloudapi/react-reverse-geocode-client';
import { useState } from 'react';
import { BsCheck, BsX} from 'react-icons/bs';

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
                <div className='w-2/5 h-[600px] p-10 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl z-[2000] justify-between items-end flex flex-wrap'>
                    
                        <div className='w-full h-1/4 flex items-center justify-center my-0 mx-auto'>
                            <p className='text-2xl text-black font-medium text-center gap-5 flex'>
                                Sie befinden sich in der Stadt 
                                <b className='text-2xl text-[#1a73e8] font-extrabold'>{data.city}</b> 
                                im Land 
                                <b className='text-2xl text-[#1a73e8] font-extrabold'>{data.countryName}</b>
                            </p>
                        </div>

                        <div className='w-9/10 h-1/4 flex justify-between items-center my-0 mx-auto'>
                            <button type="button" className='twoButton border-orange-200 active:bg-orange-300'><BsX size={50} color='#ef4444' /></button>
                            <button type="button" className='twoButton border-green-200 active:bg-green-300'><BsCheck size={50} color='#ef4444' /></button>
                        </div>
                </div>
            )}
        </>
    );
}

export default UserLocation;