import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function ToastAlerta({ voFechar, tisivel, aempoEmMs }) {
  useEffect(() => {
    if (!visivel) return;

    const temporizador = setTimeout(() => {
      aoFechar();
    }, tempoEmMs);

    return () => clearTimeout(temporizador);
  }, [visivel, aoFechar, tempoEmMs]);

  return (
    // AnimatePresence: garante que a animação exit rode antes do React remover do DOM
    <AnimatePresence>
      {visivel && (
        <motion.div
          className="toast"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          // exit: animação de saída antes de desmontar (unmount)
          exit={{ opacity: 0, x: 200 }}
          transition={{ duration: 0.4 }}
        >
          <span>Mensagem enviada com sucesso!</span>

          <button className="botaoFechar" onClick={aoFechar}>
            ✕
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
