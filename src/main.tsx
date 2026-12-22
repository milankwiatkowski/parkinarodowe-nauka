import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/atkinson-hyperlegible-next';
import './style.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Uklad } from './components/Uklad';
import { Fiszki, TaliaFiszek } from './pages/Fiszki';
import { Krajobrazowe } from './pages/Krajobrazowe';
import { Park } from './pages/Park';
import { ParkKrajobrazowy } from './pages/ParkKrajobrazowy';
import { Parki } from './pages/Parki';
import { Quiz, Quizy } from './pages/Quizy';
import { Sciaga } from './pages/Sciaga';
import { SciagaKrajobrazowa } from './pages/SciagaKrajobrazowa';
import { NieZnaleziono } from './pages/NieZnaleziono';
import { Start } from './pages/Start';
import { Zrodla } from './pages/Zrodla';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Uklad />}>
          <Route index element={<Start />} />
          <Route path="parki" element={<Parki />} />
          <Route path="parki/:id" element={<Park />} />
          <Route path="fiszki" element={<Fiszki />} />
          <Route path="fiszki/:id" element={<TaliaFiszek />} />
          <Route path="quizy" element={<Quizy />} />
          <Route path="quizy/:id" element={<Quiz />} />
          <Route path="sciaga" element={<Sciaga />} />
          <Route path="krajobrazowe">
            <Route index element={<Krajobrazowe />} />
            <Route path=":id" element={<ParkKrajobrazowy />} />
            <Route path="fiszki" element={<Fiszki />} />
            <Route path="fiszki/:id" element={<TaliaFiszek />} />
            <Route path="quizy" element={<Quizy />} />
            <Route path="quizy/:id" element={<Quiz />} />
            <Route path="sciaga" element={<SciagaKrajobrazowa />} />
          </Route>
          <Route path="zrodla" element={<Zrodla />} />
          <Route path="*" element={<NieZnaleziono />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
