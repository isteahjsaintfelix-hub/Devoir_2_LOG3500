const form = document.getElementById('atlas-form');
const countryInput = document.getElementById('country-input');
const errorMessage = document.getElementById('error-message');
const loadingIndicator = document.getElementById('loading-indicator');
const resultSection = document.getElementById('atlas-result');
const submitButton = form.querySelector('button[type="submit"]');

const flagImg = document.getElementById('country-flag');
const countryName = document.getElementById('country-name');
const countryCapital = document.getElementById('country-capital');
const countryPopulation = document.getElementById('country-population');
const countryRegion = document.getElementById('country-region');
const countryCurrency = document.getElementById('country-currency');
const countryLanguages = document.getElementById('country-languages');

const COUNTRY_DATA_URL = 'https://restcountries.com/v3.1/all?fields=name,capital,population,region,subregion,currencies,languages,flags,cca2,cca3,altSpellings,translations';
const COUNTRY_LOOKUP_URL = 'https://restcountries.com/v3.1/name/';
const COUNTRY_ALIASES = {
    'la suisse': 'Switzerland',
    'suisse': 'Switzerland',
    'la russie': 'Russia',
    'russie': 'Russia',
    'l espagne': 'Spain',
    'espagne': 'Spain',
    'le canada': 'Canada',
    'canada': 'Canada',
    'le mexique': 'Mexico',
    'mexique': 'Mexico',
    'l argentine': 'Argentina',
    'argentine': 'Argentina',
    'l italie': 'Italy',
    'italie': 'Italy',
    'l egypte': 'Egypt',
    'egypte': 'Egypt',
    'l afrique du sud': 'South Africa',
    'afrique du sud': 'South Africa',
    'le japon': 'Japan',
    'japon': 'Japan',
    'le bresil': 'Brazil',
    'bresil': 'Brazil',
    'la belgique': 'Belgium',
    'belgique': 'Belgium',
    'la turquie': 'Turkey',
    'turquie': 'Turkey',
    'le senegal': 'Senegal',
    'senegal': 'Senegal'
};
const COUNTRY_POPULATION_FALLBACKS = {
    canada: 40000000,
    haiti: 11743017,
    france: 67813000,
    japan: 125836021,
    brazil: 216422446,
    egypt: 102334404,
    'south africa': 59308690,
    morocco: 36910560,
    germany: 83240525,
    italy: 59037474,
    'united states': 331002651,
    mexico: 128932753,
    sweden: 10353442,
    nigeria: 223804632,
    kenya: 53771300,
    portugal: 10300000,
    peru: 33359415,
    norway: 5455421,
    australia: 26000000,
    india: 1417173173,
    china: 1411750000,
    russia: 144000000,
    switzerland: 8796669,
    argentina: 45711781,
    spain: 47351567,
    portugal: 10300000,
    belgium: 11555997,
    turkey: 85816199,
    turkiye: 85816199,
    senegal: 17316449,
    ghana: 33477686,
    'republic of south africa': 59308690,
    'federative republic of brazil': 216422446,
    'arab republic of egypt': 102334404,
    'republic of india': 1417173173,
    'peoples republic of china': 1411750000,
    'kingdom of belgium': 11555997,
    'republic of turkiye': 85816199,
    'republic of senegal': 17316449
};
const GLOBAL_COUNTRIES = [
    { name: { common: 'Canada', official: 'Canada' }, capital: ['Ottawa'], population: 40000000, region: 'Americas', subregion: 'North America', currencies: { CAD: { name: 'Canadian dollar', symbol: '$' } }, languages: { eng: 'English', fra: 'French' }, flags: { svg: 'https://flagcdn.com/ca.svg', alt: 'Drapeau du Canada' }, translations: { fra: { common: 'Canada', official: 'Canada' } } },
    { name: { common: 'Switzerland', official: 'Swiss Confederation' }, capital: ['Bern'], population: 8796669, region: 'Europe', subregion: 'Western Europe', currencies: { CHF: { name: 'Swiss franc', symbol: 'CHF' } }, languages: { de: 'German', fra: 'French', ita: 'Italian', roh: 'Romansh' }, flags: { svg: 'https://flagcdn.com/ch.svg', alt: 'Drapeau de la Suisse' }, altSpellings: ['CH', 'Swiss Confederation'], translations: { fra: { common: 'Suisse', official: 'Confédération suisse' } } },
    { name: { common: 'Russia', official: 'Russian Federation' }, capital: ['Moscow'], population: 144000000, region: 'Europe', subregion: 'Eastern Europe', currencies: { RUB: { name: 'Russian ruble', symbol: '₽' } }, languages: { rus: 'Russian' }, flags: { svg: 'https://flagcdn.com/ru.svg', alt: 'Drapeau de la Russie' }, altSpellings: ['RU', 'Russian Federation'], translations: { fra: { common: 'Russie', official: 'Fédération de Russie' } } },
    { name: { common: 'Haiti', official: 'Republic of Haiti' }, capital: ['Port-au-Prince'], population: 11743017, region: 'Americas', subregion: 'Caribbean', currencies: { HTG: { name: 'Gourde', symbol: 'G' } }, languages: { fra: 'French', hat: 'Haitian Creole' }, flags: { svg: 'https://flagcdn.com/ht.svg', alt: 'Drapeau d’Haïti' }, translations: { fra: { common: 'Haïti', official: 'République d’Haïti' } } },
    { name: { common: 'France', official: 'French Republic' }, capital: ['Paris'], population: 67813000, region: 'Europe', subregion: 'Western Europe', currencies: { EUR: { name: 'Euro', symbol: '€' } }, languages: { fra: 'French' }, flags: { svg: 'https://flagcdn.com/fr.svg', alt: 'Drapeau de la France' }, translations: { fra: { common: 'France', official: 'République française' } } },
    { name: { common: 'Japan', official: 'Japan' }, capital: ['Tokyo'], population: 125836021, region: 'Asia', subregion: 'Eastern Asia', currencies: { JPY: { name: 'Japanese yen', symbol: '¥' } }, languages: { jpn: 'Japanese' }, flags: { svg: 'https://flagcdn.com/jp.svg', alt: 'Drapeau du Japon' }, translations: { fra: { common: 'Japon', official: 'Japon' } } },
    { name: { common: 'Brazil', official: 'Federative Republic of Brazil' }, capital: ['Brasília'], population: 216422446, region: 'Americas', subregion: 'South America', currencies: { BRL: { name: 'Brazilian real', symbol: 'R$' } }, languages: { por: 'Portuguese' }, flags: { svg: 'https://flagcdn.com/br.svg', alt: 'Drapeau du Brésil' }, translations: { fra: { common: 'Brésil', official: 'République fédérative du Brésil' } } },
    { name: { common: 'Egypt', official: 'Arab Republic of Egypt' }, capital: ['Cairo'], population: 102334404, region: 'Africa', subregion: 'Northern Africa', currencies: { EGP: { name: 'Egyptian pound', symbol: 'E£' } }, languages: { ara: 'Arabic' }, flags: { svg: 'https://flagcdn.com/eg.svg', alt: 'Drapeau de l’Égypte' }, translations: { fra: { common: 'Égypte', official: 'République arabe d’Égypte' } } },
    { name: { common: 'South Africa', official: 'Republic of South Africa' }, capital: ['Pretoria'], population: 59308690, region: 'Africa', subregion: 'Southern Africa', currencies: { ZAR: { name: 'South African rand', symbol: 'R' } }, languages: { afr: 'Afrikaans', eng: 'English', nso: 'Northern Sotho', sot: 'Southern Sotho', tsn: 'Tswana', tso: 'Tsonga', ven: 'Venda', xho: 'Xhosa', zul: 'Zulu' }, flags: { svg: 'https://flagcdn.com/za.svg', alt: 'Drapeau de l’Afrique du Sud' }, translations: { fra: { common: 'Afrique du Sud', official: 'République d’Afrique du Sud' } } },
    { name: { common: 'Morocco', official: 'Kingdom of Morocco' }, capital: ['Rabat'], population: 36910560, region: 'Africa', subregion: 'Northern Africa', currencies: { MAD: { name: 'Moroccan dirham', symbol: 'MAD' } }, languages: { ara: 'Arabic', fra: 'French' }, flags: { svg: 'https://flagcdn.com/ma.svg', alt: 'Drapeau du Maroc' }, translations: { fra: { common: 'Maroc', official: 'Royaume du Maroc' } } },
    { name: { common: 'Germany', official: 'Federal Republic of Germany' }, capital: ['Berlin'], population: 83240525, region: 'Europe', subregion: 'Western Europe', currencies: { EUR: { name: 'Euro', symbol: '€' } }, languages: { deu: 'German' }, flags: { svg: 'https://flagcdn.com/de.svg', alt: 'Drapeau de l’Allemagne' }, translations: { fra: { common: 'Allemagne', official: 'République fédérale d’Allemagne' } } },
    { name: { common: 'Italy', official: 'Italian Republic' }, capital: ['Rome'], population: 59037474, region: 'Europe', subregion: 'Southern Europe', currencies: { EUR: { name: 'Euro', symbol: '€' } }, languages: { ita: 'Italian' }, flags: { svg: 'https://flagcdn.com/it.svg', alt: 'Drapeau de l’Italie' }, translations: { fra: { common: 'Italie', official: 'République italienne' } } },
    { name: { common: 'Argentina', official: 'Argentine Republic' }, capital: ['Buenos Aires'], population: 45711781, region: 'Americas', subregion: 'South America', currencies: { ARS: { name: 'Argentine peso', symbol: '$' } }, languages: { grn: 'Guaraní', spa: 'Spanish' }, flags: { svg: 'https://flagcdn.com/ar.svg', alt: 'Drapeau de l’Argentine' }, altSpellings: ['AR', 'Argentine Republic', 'Republic of Argentina'], translations: { fra: { common: 'Argentine', official: 'République argentine' } } },
    { name: { common: 'Mexico', official: 'United Mexican States' }, capital: ['Mexico City'], population: 128932753, region: 'Americas', subregion: 'North America', currencies: { MXN: { name: 'Mexican peso', symbol: '$' } }, languages: { spa: 'Spanish' }, flags: { svg: 'https://flagcdn.com/mx.svg', alt: 'Drapeau du Mexique' }, altSpellings: ['MX', 'United Mexican States'], translations: { fra: { common: 'Mexique', official: 'États-Unis du Mexique' } } },
    { name: { common: 'Spain', official: 'Kingdom of Spain' }, capital: ['Madrid'], population: 47351567, region: 'Europe', subregion: 'Southern Europe', currencies: { EUR: { name: 'Euro', symbol: '€' } }, languages: { spa: 'Spanish' }, flags: { svg: 'https://flagcdn.com/es.svg', alt: 'Drapeau de l’Espagne' }, altSpellings: ['ES', 'Kingdom of Spain'], translations: { fra: { common: 'Espagne', official: 'Royaume d’Espagne' } } },
    { name: { common: 'Nigeria', official: 'Federal Republic of Nigeria' }, capital: ['Abuja'], population: 223804632, region: 'Africa', subregion: 'Western Africa', currencies: { NGN: { name: 'Naira', symbol: '₦' } }, languages: { eng: 'English' }, flags: { svg: 'https://flagcdn.com/ng.svg', alt: 'Drapeau du Nigeria' }, altSpellings: ['NG', 'Federal Republic of Nigeria'], translations: { fra: { common: 'Nigéria', official: 'République fédérale du Nigéria' } } },
    { name: { common: 'India', official: 'Republic of India' }, capital: ['New Delhi'], population: 1417173173, region: 'Asia', subregion: 'Southern Asia', currencies: { INR: { name: 'Indian rupee', symbol: '₹' } }, languages: { eng: 'English', hin: 'Hindi', tam: 'Tamil' }, flags: { svg: 'https://flagcdn.com/in.svg', alt: 'Drapeau de l’Inde' }, altSpellings: ['IN', 'Republic of India'], translations: { fra: { common: 'Inde', official: 'République de l’Inde' } } },
    { name: { common: 'China', official: 'People\'s Republic of China' }, capital: ['Beijing'], population: 1411750000, region: 'Asia', subregion: 'Eastern Asia', currencies: { CNY: { name: 'Renminbi', symbol: '¥' } }, languages: { zho: 'Chinese' }, flags: { svg: 'https://flagcdn.com/cn.svg', alt: 'Drapeau de la Chine' }, altSpellings: ['CN', 'People\'s Republic of China'], translations: { fra: { common: 'Chine', official: 'République populaire de Chine' } } },
    { name: { common: 'Australia', official: 'Commonwealth of Australia' }, capital: ['Canberra'], population: 26000000, region: 'Oceania', subregion: 'Australia and New Zealand', currencies: { AUD: { name: 'Australian dollar', symbol: '$' } }, languages: { eng: 'English' }, flags: { svg: 'https://flagcdn.com/au.svg', alt: 'Drapeau de l’Australie' }, altSpellings: ['AU', 'Commonwealth of Australia'], translations: { fra: { common: 'Australie', official: 'Commonwealth d’Australie' } } },
    { name: { common: 'Belgium', official: 'Kingdom of Belgium' }, capital: ['Brussels'], population: 11555997, region: 'Europe', subregion: 'Western Europe', currencies: { EUR: { name: 'Euro', symbol: '€' } }, languages: { deu: 'German', fra: 'French', nld: 'Dutch' }, flags: { svg: 'https://flagcdn.com/be.svg', alt: 'Drapeau de la Belgique' }, altSpellings: ['BE', 'Kingdom of Belgium'], translations: { fra: { common: 'Belgique', official: 'Royaume de Belgique' } } },
    { name: { common: 'Turkey', official: 'Republic of Türkiye' }, capital: ['Ankara'], population: 85816199, region: 'Asia', subregion: 'Western Asia', currencies: { TRY: { name: 'Turkish lira', symbol: '₺' } }, languages: { tur: 'Turkish' }, flags: { svg: 'https://flagcdn.com/tr.svg', alt: 'Drapeau de la Turquie' }, altSpellings: ['TR', 'Republic of Turkey', 'Republic of Türkiye'], translations: { fra: { common: 'Turquie', official: 'République de Turquie' } } },
    { name: { common: 'Senegal', official: 'Republic of Senegal' }, capital: ['Dakar'], population: 17316449, region: 'Africa', subregion: 'Western Africa', currencies: { XOF: { name: 'West African CFA franc', symbol: 'CFA' } }, languages: { fra: 'French' }, flags: { svg: 'https://flagcdn.com/sn.svg', alt: 'Drapeau du Sénégal' }, altSpellings: ['SN', 'Republic of Senegal'], translations: { fra: { common: 'Sénégal', official: 'République du Sénégal' } } },
    { name: { common: 'Ghana', official: 'Republic of Ghana' }, capital: ['Accra'], population: 33477686, region: 'Africa', subregion: 'Western Africa', currencies: { GHS: { name: 'Ghanaian cedi', symbol: '₵' } }, languages: { eng: 'English' }, flags: { svg: 'https://flagcdn.com/gh.svg', alt: 'Drapeau du Ghana' }, altSpellings: ['GH', 'Republic of Ghana'], translations: { fra: { common: 'Ghana', official: 'République du Ghana' } } },
    { name: { common: 'Kenya', official: 'Republic of Kenya' }, capital: ['Nairobi'], population: 53771300, region: 'Africa', subregion: 'Eastern Africa', currencies: { KES: { name: 'Kenyan shilling', symbol: 'KSh' } }, languages: { eng: 'English', swa: 'Swahili' }, flags: { svg: 'https://flagcdn.com/ke.svg', alt: 'Drapeau du Kenya' }, altSpellings: ['KE', 'Republic of Kenya'], translations: { fra: { common: 'Kenya', official: 'République du Kenya' } } },
    { name: { common: 'Portugal', official: 'Portuguese Republic' }, capital: ['Lisbon'], population: 10300000, region: 'Europe', subregion: 'Southern Europe', currencies: { EUR: { name: 'Euro', symbol: '€' } }, languages: { por: 'Portuguese' }, flags: { svg: 'https://flagcdn.com/pt.svg', alt: 'Drapeau du Portugal' }, altSpellings: ['PT', 'Portuguese Republic'], translations: { fra: { common: 'Portugal', official: 'République portugaise' } } },
    { name: { common: 'Peru', official: 'Republic of Peru' }, capital: ['Lima'], population: 33359415, region: 'Americas', subregion: 'South America', currencies: { PEN: { name: 'Peruvian sol', symbol: 'S/' } }, languages: { aym: 'Aymara', grn: 'Guaraní', que: 'Quechua', spa: 'Spanish' }, flags: { svg: 'https://flagcdn.com/pe.svg', alt: 'Drapeau du Pérou' }, altSpellings: ['PE', 'Republic of Peru'], translations: { fra: { common: 'Pérou', official: 'République du Pérou' } } },
    { name: { common: 'Norway', official: 'Kingdom of Norway' }, capital: ['Oslo'], population: 5455421, region: 'Europe', subregion: 'Northern Europe', currencies: { NOK: { name: 'Norwegian krone', symbol: 'kr' } }, languages: { nob: 'Norwegian Bokmål', nno: 'Norwegian Nynorsk', smi: 'Sami' }, flags: { svg: 'https://flagcdn.com/no.svg', alt: 'Drapeau de la Norvège' }, altSpellings: ['NO', 'Kingdom of Norway'], translations: { fra: { common: 'Norvège', official: 'Royaume de Norvège' } } },
    { name: { common: 'Sweden', official: 'Kingdom of Sweden' }, capital: ['Stockholm'], population: 10353442, region: 'Europe', subregion: 'Northern Europe', currencies: { SEK: { name: 'Swedish krona', symbol: 'kr' } }, languages: { swe: 'Swedish' }, flags: { svg: 'https://flagcdn.com/se.svg', alt: 'Drapeau de la Suède' }, altSpellings: ['SE', 'Kingdom of Sweden'], translations: { fra: { common: 'Suède', official: 'Royaume de Suède' } } }
];
let countriesCache = null;
let countriesLoadPromise = null;

function normalizeText(value) {
    return (value || '')
        .toLowerCase()
        .trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function getSearchTokens(value) {
    const stopWords = new Set(['la', 'le', 'les', 'du', 'de', 'des', 'the', 'a', 'an', 'of', 'et', 'and']);
    return normalizeText(value)
        .split(' ')
        .filter(Boolean)
        .filter((token) => !stopWords.has(token));
}

function getCountrySearchValues(country) {
    const values = [];

    const addValue = (value) => {
        if (typeof value === 'string') {
            const trimmedValue = value.trim();
            if (trimmedValue) {
                values.push(trimmedValue);
            }
        }
    };

    addValue(country?.name?.common);
    addValue(country?.name?.official);

    if (Array.isArray(country?.altSpellings)) {
        country.altSpellings.forEach(addValue);
    }

    if (country?.name?.nativeName) {
        Object.values(country.name.nativeName).forEach((nativeName) => {
            addValue(nativeName?.common);
            addValue(nativeName?.official);
        });
    }

    if (country?.translations) {
        Object.values(country.translations).forEach((translation) => {
            addValue(translation?.common);
            addValue(translation?.official);
        });
    }

    return values;
}

function findCountryByName(data, query) {
    const search = normalizeText(query);
    if (!search) {
        return null;
    }

    const aliasTarget = COUNTRY_ALIASES[search];
    if (aliasTarget) {
        const aliasMatch = data.find((item) => {
            const commonName = normalizeText(item?.name?.common);
            const officialName = normalizeText(item?.name?.official);
            return commonName === normalizeText(aliasTarget) || officialName === normalizeText(aliasTarget);
        });

        if (aliasMatch) {
            return aliasMatch;
        }
    }

    const searchTokens = getSearchTokens(query);

    const country = data.find((item) => {
        const nameValues = getCountrySearchValues(item).map(normalizeText);

        return nameValues.some((value) => {
            if (!value) {
                return false;
            }

            if (value === search) {
                return true;
            }

            if (value.includes(search)) {
                return true;
            }

            const valueTokens = getSearchTokens(value);
            if (!valueTokens.length || !searchTokens.length) {
                return false;
            }

            return searchTokens.every((token) => valueTokens.includes(token));
        });
    });

    return country || null;
}

async function loadCountries() {
    if (countriesCache) {
        return countriesCache;
    }

    if (countriesLoadPromise) {
        return countriesLoadPromise;
    }

    const localData = Array.isArray(window.COUNTRIES_DATA) && window.COUNTRIES_DATA.length > 0
        ? window.COUNTRIES_DATA
        : GLOBAL_COUNTRIES;

    countriesCache = localData;

    countriesLoadPromise = (async () => {
        try {
            const response = await fetch(COUNTRY_DATA_URL);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            const normalizedData = Array.isArray(data) ? data : Object.values(data || {});
            const isValidCountryList = normalizedData.some((item) => item && typeof item === 'object' && (item.name || item.capital || item.population));

            if (isValidCountryList && normalizedData.length > 1) {
                countriesCache = normalizedData;
                console.log('loaded countries', countriesCache.length, 'from remote');
            } else {
                countriesCache = localData;
            }
        } catch (error) {
            console.log('load countries failed', error);
            countriesCache = localData;
        }

        return countriesCache;
    })();

    return countriesLoadPromise;
}

async function fetchCountryByName(query) {
    const countries = await loadCountries();
    const country = findCountryByName(countries, query);
    if (country) {
        return country;
    }

    try {
        const response = await fetch(`${COUNTRY_LOOKUP_URL}${encodeURIComponent(query)}?fields=name,capital,population,region,subregion,currencies,languages,flags,cca2,cca3,altSpellings,translations`);
        if (!response.ok) {
            return null;
        }

        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
            return data[0];
        }

        if (data && typeof data === 'object') {
            if (Array.isArray(data[0])) {
                return data[0][0] || null;
            }
            if (data?.name || data?.capital || data?.population) {
                return data;
            }
        }

        return null;
    } catch (error) {
        console.log('country lookup failed', error);
        return null;
    }
}

(async function preloadCountries() {
    await loadCountries();
})();

function resetValidation() {
    countryInput.removeAttribute('aria-invalid');
    countryInput.removeAttribute('aria-describedby');
    errorMessage.textContent = '';
    errorMessage.classList.add('hidden');
}

function setLoading(isLoading) {
    loadingIndicator.classList.toggle('hidden', !isLoading);
    submitButton.disabled = isLoading;
}

function clearResult() {
    flagImg.removeAttribute('src');
    flagImg.alt = '';
    flagImg.classList.add('hidden');
    countryName.textContent = '';
    countryCapital.textContent = '';
    countryPopulation.textContent = '';
    countryRegion.textContent = '';
    countryCurrency.textContent = '';
    countryLanguages.textContent = '';
    resultSection.classList.add('hidden');
}

function formatPopulation(value) {
    if (value === undefined || value === null || value === '') {
        return 'N/A';
    }

    const number = Number(value);
    if (Number.isFinite(number)) {
        return new Intl.NumberFormat('fr-FR', {
            maximumFractionDigits: 0
        }).format(number);
    }

    if (typeof value === 'object' && value !== null) {
        const nestedValue = value?.population || value?.value || value?.count;
        return formatPopulation(nestedValue);
    }

    return 'N/A';
}

function getCountryPopulation(country) {
    if (typeof country?.population === 'number' && Number.isFinite(country.population)) {
        return country.population;
    }

    if (typeof country?.population === 'string' && country.population.trim()) {
        return country.population;
    }

    const candidateNames = getCountrySearchValues(country)
        .map(normalizeText)
        .filter(Boolean);

    for (const candidateName of candidateNames) {
        const fallbackPopulation = COUNTRY_POPULATION_FALLBACKS[candidateName];
        if (fallbackPopulation !== undefined) {
            return fallbackPopulation;
        }
    }

    return null;
}

function getCountryFlag(country) {
    const code = country?.cca2 || country?.cca3 || country?.ccn3 || '';
    const flagUrl = country?.flags?.svg || country?.flags?.png || '';

    if (flagUrl) {
        return { src: flagUrl, alt: country?.flags?.alt || `Drapeau de ${country?.name?.common || 'ce pays'}` };
    }

    if (code) {
        const normalizedCode = code.toLowerCase();
        return {
            src: `https://flagcdn.com/${normalizedCode}.svg`,
            alt: `Drapeau de ${country?.name?.common || 'ce pays'}`
        };
    }

    return null;
}

function displayCountry(country) {
    const name = country?.name?.common || country?.name?.official || 'N/A';
    const capital = Array.isArray(country?.capital)
        ? country.capital[0]
        : country?.capital || 'N/A';
    const population = formatPopulation(getCountryPopulation(country));
    const region = country?.region || country?.subregion || 'N/A';
    const currencies = country?.currencies
        ? Object.entries(country.currencies)
            .map(([code, info]) => `${info?.name || code} (${code})`)
            .join(', ')
        : 'N/A';
    const languages = country?.languages
        ? Object.values(country.languages).join(', ')
        : 'N/A';

    const flagInfo = getCountryFlag(country);
    if (flagInfo) {
        flagImg.src = flagInfo.src;
        flagImg.alt = flagInfo.alt;
        flagImg.classList.remove('hidden');
        flagImg.style.display = 'block';
    } else {
        flagImg.removeAttribute('src');
        flagImg.alt = '';
        flagImg.classList.add('hidden');
        flagImg.style.display = 'none';
    }

    countryName.textContent = name;
    countryCapital.textContent = capital;
    countryPopulation.textContent = population;
    countryRegion.textContent = region;
    countryCurrency.textContent = currencies;
    countryLanguages.textContent = languages;
    resultSection.classList.remove('hidden');
}

function displayError(message) {
    clearResult();
    countryName.textContent = 'Erreur';
    countryCapital.textContent = '—';
    countryPopulation.textContent = '—';
    countryRegion.textContent = '—';
    countryCurrency.textContent = message;
    countryLanguages.textContent = '—';
    resultSection.classList.remove('hidden');
}

countryInput.addEventListener('input', () => {
    if (countryInput.value.trim() !== '') {
        resetValidation();
    }
});

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const query = (countryInput?.value || '').trim();

    if (!query) {
        if (countryInput) {
            countryInput.setAttribute('aria-invalid', 'true');
            countryInput.setAttribute('aria-describedby', 'error-message');
        }
        if (errorMessage) {
            errorMessage.textContent = 'Le champ de recherche ne peut pas être vide.';
            errorMessage.classList.remove('hidden');
        }
        clearResult();
        return;
    }

    resetValidation();
    setLoading(true);
    clearResult();

    try {
        const country = await fetchCountryByName(query);

        if (!country) {
            displayError('Aucun résultat trouvé pour cette recherche. Veuillez vérifier l\'orthographe.');
            return;
        }

        displayCountry(country);
    } catch (error) {
        displayError('Connexion impossible. Veuillez vérifier votre accès à internet.');
    } finally {
        setLoading(false);
    }
});

clearResult();