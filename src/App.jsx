import imagenRickMorty from '../src/img/rick-morty.png'
import { useState } from 'react'
import Characters from './components/Characters'
import './App.css'
import Navegador from './components/Navegador'
import PaginasMenu from './components/PaginasMenu'

const App = () => {

  //Agregamos un estado para almacenar los personajes 
  const [characters, setCharacters] = useState(null);
  
  //A
  const [info, setInfo] = useState(null);
  const [page, setPage] = useState(1);
  const [searchName, setSearchName] = useState('');
  
  //URL base de la API
  const urlBase = 'https://rickandmortyapi.com/api/character';

  //Función para hacer la petición a la API
  const reqApi = async (url = `${urlBase}?page=1`) => {
    try{
      const api = await fetch(url);
      const data = await api.json();

      if(data.error){
        setCharacters([]);
        setInfo(null);
        return;
      }

      setCharacters(data.results);
      setInfo(data.info);

    } catch (error) {
      console.error('Error al obtener los personajes:', error);
      setCharacters([]);
      setInfo(null);
    }
  }

  //Función para navegar y buscar personajes
  const onNext = () => {
    if(info && info.next){
      reqApi(info.next);
      setPage(prev => prev + 1);
    }
  }

  const onPrev = () => {
    if(info && info.prev){
      reqApi(info.prev);
      setPage(prev => prev - 1);
    }
  }

  const onLoadPage = (p) => {
    if(p === page) return;
    let url = `${urlBase}?page=${p}`;
    if(searchName){
        url += `&name=${searchName}`;
    }
    reqApi(url);
    setPage(p); 
  }

  const onSearch = (name) => {
    setSearchName(name);
    setPage(1);
    if(name){
      reqApi (`${urlBase}?name=${name}`);
    } else {
      reqApi(`${urlBase}?page=1`);
    }
  }

  const resetCharacters = () => {
    setCharacters(null);
    setInfo(null);
    setPage(1);
    setSearchName('');
  }

  const handleInitialSearch = () => {
    reqApi(`${urlBase}?page=1`);
  }
  
 return (
      <div className='App'>
            <header>
                <h1 className='title'>Rick & Morty</h1>
                {
                    characters !== null ? (
                        <>
                            {/* 1. Componente de Controles (Buscador y Navegación Superior) */}
                            <Navegador info={info} page={page} onPrev={onPrev} onNext={onNext} onSearch={onSearch} isSearching={searchName !== ''} />
                            
                            {/* Renderizado de la lista o mensaje de error */}
                            {characters.length > 0 ? (
                                <>
                                    {/* 2. Componente de Characters */}
                                    <Characters characters={characters} setCharacters={setCharacters} />
                                    
                                    {/* 3. Componente de Paginación Numérica Inferior */}
                                    <PaginasMenu info={info} page={page} onPrev={onPrev} onNext={onNext} onLoadPage={onLoadPage} />
                                </>
                            ) : (
                                // Mensaje de No Encontrados
                                <div style={{ 
                                    padding: '3rem', textAlign: 'center', background: '#ffffff', borderRadius: '0.5rem', margin: '2rem 0', border: '1px solid #dee2e6'}}>
                                    <h3 style={{ color: '#6c757d', marginBottom: '1rem' }}>No se encontraron personajes</h3>
                                    <p style={{ color: '#6c757d', marginBottom: '2rem' }}>
                                        Intenta con otro nombre.
                                    </p>
                                    <button className='btn-search' onClick={resetCharacters}>Volver al Inicio</button>
                                </div>
                            )}
                        </>
                    ) : (
                        // Vista inicial
                        <>
                            <img src={imagenRickMorty} alt='Rick&Morty' className='img-home'/>
                            <br />
                            <button onClick={handleInitialSearch} className='btn-search'>Buscar Personajes</button>
                        </>
                    )
                }
            </header>
        </div>
  )
}

export default App