import { useState } from 'react';
import { BsCheck, BsX, BsArrowLeft } from 'react-icons/bs';

function YourCity() {

const [showCity, setShowCity] = useState(false);

const germanCities = [
    'Berlin', 'Hamburg', 'München', 'Köln', 'Frankfurt am Main',
    'Stuttgart', 'Düsseldorf', 'Leipzig', 'Dortmund', 'Essen',
    'Bremen', 'Dresden', 'Hannover', 'Nürnberg', 'Duisburg',
    'Bochum', 'Wuppertal', 'Bielefeld', 'Bonn', 'Münster',
    'Karlsruhe', 'Mannheim', 'Augsburg', 'Wiesbaden', 'Mönchengladbach',
    'Gelsenkirchen', 'Braunschweig', 'Chemnitz', 'Kiel', 'Aachen',
    'Halle (Saale)', 'Magdeburg', 'Freiburg im Breisgau', 'Krefeld', 'Lübeck',
    'Oberhausen', 'Erfurt', 'Mainz', 'Rostock', 'Kassel',
    'Hagen', 'Potsdam', 'Saarbrücken', 'Hamm', 'Ludwigshafen am Rhein',
    'Oldenburg', 'Osnabrück', 'Leverkusen', 'Heidelberg', 'Solingen',
    'Darmstadt', 'Herne', 'Neuss', 'Regensburg', 'Paderborn',
    'Ingolstadt', 'Würzburg', 'Fürth', 'Wolfsburg', 'Offenbach am Main',
    'Ulm', 'Heilbronn', 'Pforzheim', 'Göttingen', 'Bottrop',
    'Trier', 'Recklinghausen', 'Reutlingen', 'Bremerhaven', 'Koblenz',
    'Bergisch Gladbach', 'Jena', 'Remscheid', 'Erlangen', 'Moers',
    'Siegen', 'Hildesheim', 'Salzgitter', 'Cottbus'
];

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCity, setSelectedCity] = useState('');

    const filterCities = germanCities.filter((city) =>
        city.toLowerCase().startsWith(searchTerm.toLowerCase())
    );

    const handle = (city: string) => {
        setSelectedCity(city);
        setSearchTerm('');
    };

    return (
        <>
            <button type="button" onClick={() => setShowCity(true)} className="bg-black shadow-[0_0_28px_#fff] text-white w-2/5 h-12 rounded-2xl font-medium text-[20px]">
                Dein Platz
            </button>

            {showCity&& <div className='w-full h-screen fixed bg-black/60 -translate-x-1/2 -translate-y-1/2 z-[1999] top-1/2 left-1/2'></div> }

            {showCity &&
                <div className='w-2/5 h-[600px] p-12 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl z-[2000] flex justify-between items-center flex-col gap-16'>

                    {!selectedCity && (
                        <>
                    <p className='text-4xl text-black font-bold'>Wähle deine Stadt</p>

                    <div className='w-[70%] h-screen flex justify-center items-start flex-wrap'>
                        <input
                            type="search"
                            value={searchTerm}
                            onChange={(X) => setSearchTerm(X.target.value)}
                            placeholder='stadt suchen...'
                            className="w-full h-10 py-[10px] px-[15px] border-2 border-solid border-[#00bfff] rounded-[10px] text-[17px] outline-none transition-all duration-500 ease-in-out box-border mx-auto my-0 focus:w-full focus:h-12.5 focus:text-[19px] focus:border-[#0c70f3] focus:shadow-[0_0_5px_5px_rgba(26,115,232,0.484)]"
                        />
                        
                        {searchTerm && (
                            <ul className="w-4/5 h-auto flex items-center justify-center gap-4 list-none flex-wrap mt-5">
                                {filterCities.length > 0 ? (
                                filterCities.map((item) => (
                                <li key={item} onClick={() => handle(item)} className="text-xl bg-[#777777]/25 text-black p-2.5 rounded-xl hover:bg-[#00bfff66] hover:shadow-[0_0_5px_5px_#00bfff]">{item}</li>
                                ))) : (<li className='text-3xl text-red-400'>Keine Stadt gefunden!</li>)
                                }
                            </ul>
                        )}
                    </div>
                    </>
                        )}

                    {selectedCity && (
                        <div className='w-full h-9/10 flex justify-center items-center gap-5 '>
                            <p className='text-4xl text-black font-medium'>Deine Stadt:</p>
                            <p className='text-4xl text-[#1a73e8] font-extrabold'>{selectedCity}</p>
                        </div>
                    )}

                    <div className='w-9/10 h-auto flex justify-between items-center'>
                        {!selectedCity && (
                            <button type="button" onClick={() => setShowCity(false)} className='twoButton border-orange-200 active:bg-orange-300'><BsX size={50} color='#ef4444' /></button>
                        )}
                        {selectedCity && (
                            <>
                                <button type="button" onClick={() => setSelectedCity('')} className='twoButton border-orange-200 active:bg-blue-300'><BsArrowLeft size={50} color='#ef4444' /></button>
                                <button type="button" className='twoButton border-orange-200 active:bg-green-300'><BsCheck size={50} color='#ef4444' /></button>
                            </>
                        )}
                    </div>
                </div>
            }
        </>
    );
}

export default YourCity;