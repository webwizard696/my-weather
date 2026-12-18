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

    // ✅ State برای متن جستجو
    const [searchTerm, setSearchTerm] = useState('');
    
    // ✅ State برای شهر انتخاب شده
    const [selectedCity, setSelectedCity] = useState('');

    // ✅ فیلتر کردن شهرها بر اساس متن جستجو
    const filteredCities = germanCities.filter((city) =>
        city.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // ✅ وقتی کاربر روی یک شهر کلیک کرد
    const handleSelectCity = (city: string) => {
        setSelectedCity(city);
        setSearchTerm('');   // خالی کردن جستجو
    };
    return (
        <>
            <button type="button" onClick={() => setShowCity(true)} className="styleButtomDarck">Dein Platz</button>

            { showCity && 
                <div className='darckBefor'></div>
            }

            { showCity &&
                <div className='divCity'>
                    <p>Wähle deine Stadt</p>
                    <div>
                        <input type="search" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder='stadt suchen...' className='searchInput' />
                        
            {searchTerm && (
                <ul className="cityList">
                    {filteredCities.length > 0 ? (
                        filteredCities.map((city) => (
                            <li key={city} onClick={() => handleSelectCity(city)} className="cityItem">{city}</li>
                        ))
                    ) : (<li className="noResult">Keine Stadt gefunden</li>)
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