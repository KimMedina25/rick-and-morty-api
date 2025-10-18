import React from 'react'

const Navegador = ({info, page, onPrev, onNext, onSearch, isSearching}) => {


  const [name, setName] = React.useState('');

  const handleSearch = () => {
    if (onSearch) onSearch(name.trim());
  };
  
  return (
    <div className='controls-card'>

      {/* Siguiente y Anterior */}
      <div className='top-row'>
        <button onClick={onPrev} disabled={!info || !info.prev} className='btn-page'>Anterior</button>
        <button onClick={onNext} disabled={!info || !info.next} className='btn-page'>Siguiente</button>
        <div style={{ color: '#6c757d', fontWeight: '500' }}>
              {info && `Página ${page} de ${info.pages}`}
        </div>
      </div>

      {/* Buscador */}
      <div className='search-row'>
        <label>Nombre:</label>
        <input type='text'value={name} onChange={(e) =>{
          const v = e.target.value; 
          setName(v); 
          if(v.trim() === '' && isSearching){
            if (onSearch) onSearch(''); 
          }
        }}
        onKeyDown={(e) => { if(e.key === 'Enter') handleSearch(); 
        }}
        placeholder='Buscar tu personaje favorito' 
        />
        <button onClick={handleSearch} className='btn-search'>
          Buscar
        </button>
      </div>


    </div>
  )
}

export default Navegador
