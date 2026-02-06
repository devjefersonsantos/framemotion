import { useState } from "react";

import CardBoasVindas from "./components/CardBoasVindas";
import BotaoEnviar from "./components/BotaoEnviar";
import ListaCascata from "./components/ListaCascata";
import ToastAlerta from "./components/ToastAlerta";

export default function App() {
  const [toastVisivel, setToastVisivel] = useState(false);

  function abrirToast() {
    setToastVisivel(true);
  }

  function fecharToast() {
    setToastVisivel(false);
  }

  return (
    <div className="pagina">
      <h1 className="titulo">Atividade: Framer Motion</h1>

      <section className="bloco">
        <h2 className="subtitulo">Parte 1 — Card de Boas-vindas</h2>
        <CardBoasVindas />
      </section>

      <section className="bloco">
        <h2 className="subtitulo">Parte 2 — Botão com Gestos</h2>
        <BotaoEnviar />
      </section>

      <section className="bloco">
        <h2 className="subtitulo">Parte 3 — Lista com Cascata (Variants)</h2>
        <ListaCascata />
      </section>

      <section className="bloco">
        <h2 className="subtitulo">Parte 4 — Toast com saída (AnimatePresence)</h2>

        <button className="botaoNormal" onClick={abrirToast}>
          Mostrar Toast
        </button>

        <ToastAlerta
          visivel={toastVisivel}
          aoFechar={fecharToast}
          tempoEmMs={3000}
        />
      </section>
    </div>
  );
}
