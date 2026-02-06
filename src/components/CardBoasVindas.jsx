import { motion } from "framer-motion";

export default function CardBoasVindas() {
  return (
    <motion.div
      className="card"
      // initial: define o estado inicial do componente ao renderizar
      initial={{ opacity: 0, y: 40 }}
      // animate: define o estado final (para onde ele vai animar)
      animate={{ opacity: 1, y: 0 }}
      // transition: define tempo e estilo da animação (1.2 segundos)
      transition={{ duration: 1.2 }}
    >
      <h3>Bem-vindo(a)!</h3>
      <p>Esse card aparece com animação assim que entra na tela.</p>
    </motion.div>
  );
}
