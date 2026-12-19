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
            <button type="button" onClick={() => setShowCity(true)} className="styleButtomDarck">Dein Platz</button>

            {showCity&& <div className='darckBefor'></div> }

            {showCity &&
                <div className='divCity'>
                    <p className='textChooseOneItem'>Wähle deine Stadt</p>

                    {selectedCity &&(
                        <p className="selectedCity">
                            Ausgewählte Stadt: <strong>{selectedCity}</strong>
                        </p>
                    )}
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