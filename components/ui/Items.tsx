import * as motion from "motion/react-client";

function Items({ Number = "", title, headingTag = "h2" }: any) {
  const Heading = headingTag;
  return (
    <motion.div
      className="mb-6 md:mb-8"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className={Number ? "border-l-4 border-blue-500 pl-4" : undefined}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Heading className="text-4xl md:text-5xl font-bold text-foreground">
          {Number && <span className="text-blue-500">{Number}. </span>}
          {title}
        </Heading>
      </motion.div>
    </motion.div>
  );
}

export default Items;
