import React from 'react'

const PaginasMenu = ({info, page, onPrev, onNext, onLoadPage}) => {
  
    const siguientePagina = (p) => {
        if(onLoadPage) onLoadPage(p);
    }

    //Lista de botones de paginas
    const paginas = () => {
        if(!info || !info.pages) return [];
        const totalPaginas = info.pages;
        const currentPage = page;
        const maxButtons = 10; 
        const pages = [];

        if(totalPaginas <= maxButtons){
            for(let i=1; i<= totalPaginas; i++) pages.push(i);
            return pages;
    }

    pages.push(1);
    let start = Math.max(2, currentPage - 2);
    let end = Math.min(totalPaginas - 1, currentPage + 2);
    
    // Lógica de ajuste para que se vean bien los elipsis
    if (currentPage <= 3) {
        start = 2;
        end = Math.min(totalPaginas - 1, 5);
    } else if (currentPage >= totalPaginas - 2) {
        start = Math.max(2, totalPaginas - 4);
        end = totalPaginas - 1;
    }

    if (start > 2) pages.push('...');
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < totalPaginas - 1) pages.push('...');
        
    if (totalPaginas > 1 && !pages.includes(totalPaginas)) pages.push(totalPaginas);
    return pages;
    };
    
    if (!info || info.pages <=1) {
        return null;
    }


    return (
    <div className='pagination-card'>
            <div>
                <button onClick={onPrev} disabled={!info || !info.prev} className='btn-page'>
                    Anterior
                </button>
                {paginas().map((p, idx) => (
                    p === '...' ? (
                        <span key={`e-${idx}`} className='ellipsis-span'>...</span>
                    ) : (
                        <button 
                            key={p} 
                            onClick={() => siguientePagina(p)} 
                            className={`btn-page${p === page ? ' active' : ''}`}
                        >
                            {p}
                        </button>
                    )
                ))}
                <button onClick={onNext} disabled={!info || !info.next} className='btn-page'>
                    Siguiente
                </button>
            </div>
        </div>
  )
}

export default PaginasMenu
