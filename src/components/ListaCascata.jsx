import { motion } from "framer-motion";

const itens = [
  "Estudar React",
  "Instalar Framer Motion",
  "Criar animação com Variants",
  "Testar gestos no botão",
  "Finalizar a atividade",
];

// Variants: objeto externo com os estados da animação (sem colocar tudo no JSX)
const variantesContainer = {
  escondido: { opacity: 0 },
  visivel: {
    opacity: 1,
    transition: {
      // staggerChildren: faz os filhos aparecerem um por um (efeito cascata)
      staggerChildren: 0.2,
    },
  },
};

const variantesItem = {
  escondido: { opacity: 0, y: 20 },
  visivel: { opacity: 1, y: 0 },
};

export default function ListaCascata() {
  return (
    <motion.ul
      className="lista"
      variants={variantesContainer}
      initial="escondido"
      animate="visivel"
    >
      {itens.map((texto, index) => (
        <motion.li
          key={index}
          className="itemLista"
          variants={variantesItem}
        >
          {texto}
        </motion.li>
      ))}
    </motion.ul>
  );
}
