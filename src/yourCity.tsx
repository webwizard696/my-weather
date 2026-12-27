import './yourCity.css';
import { useState } from 'react';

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
                    <p className='textChooseOneItem'>Wähle deine Stadt</p>

                    <div className='boxSearchItem'>
                        <input
                            type="search"
                            value={searchTerm}
                            onChange={(X) => setSearchTerm(X.target.value)}
                            placeholder='stadt suchen...'
                            className='searchInput'
                        />
                        
                        {searchTerm && (
                            <ul className="cityList">
                                {filterCities.length > 0 ? (
                                filterCities.map((item) => (
                                <li key={item} onClick={() => handle(item)} className="cityItem">{item}</li>
                                ))) : (<li className="noResult">Keine Stadt gefunden</li>)
                                }
                            </ul>
                        )}
                    </div>
                </div>
            }
        </>
    );
}

export default YourCity;