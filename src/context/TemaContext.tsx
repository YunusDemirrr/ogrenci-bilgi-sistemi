
import { createContext, ReactNode, useContext, useState } from 'react';

type TemaTipi = {
  maviTema: boolean;
  anaRenk: string;
  arkaPlan: string;
  temaDegistir: () => void;
};

const TemaContext = createContext<TemaTipi | undefined>(undefined);

export function TemaSaglayici({ children }: { children: ReactNode }) {
  const [maviTema, setMaviTema] = useState(true);

  const anaRenk = maviTema ? '#1d4ed8' : '#be123c';
  const arkaPlan = maviTema ? '#eff6ff' : '#fff1f2';

  function temaDegistir() {
    setMaviTema(!maviTema);
  }

  return (
    <TemaContext.Provider
      value={{ maviTema, anaRenk, arkaPlan, temaDegistir }}
    >
      {children}
    </TemaContext.Provider>
  );
}

export function useTema() {
  const tema = useContext(TemaContext);

  if (!tema) {
    throw new Error('TemaSaglayici bulunamadı.');
  }

  return tema;
}
