import { motion } from "framer-motion";

export default function BotaoEnviar() {
  return (
    <motion.button
      className="botaoEnviar"
      // whileHover: anima quando o mouse passa por cima
      whileHover={{ scale: 1.05 }}
      // whileTap: anima enquanto estiver pressionando (efeito clique)
      whileTap={{ scale: 0.95 }}
    >
      Enviar
    </motion.button>
  );
}
