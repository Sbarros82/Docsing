import { useRouter } from "next/router";

import { motion } from "motion/react";

import { useLocale } from "@/context/locale-context";
import { STAGGER_CHILD_VARIANTS } from "@/lib/constants";

import { Button } from "../ui/button";

export default function Intro() {
  const router = useRouter();
  const { t } = useLocale();

  return (
    <motion.div
      className="z-10"
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, type: "spring" }}
    >
      <motion.div
        variants={{
          show: {
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
        initial="hidden"
        animate="show"
        className="mx-5 flex flex-col items-center space-y-10 text-center sm:mx-auto"
      >
        <motion.h1
          className="font-display text-4xl font-bold text-foreground transition-colors sm:text-5xl"
          variants={STAGGER_CHILD_VARIANTS}
        >
          {t("welcome.title")}{" "}
          <span className="font-bold tracking-tighter">Papermark</span>
        </motion.h1>
        <motion.p
          className="max-w-md text-accent-foreground/80 transition-colors sm:text-lg"
          variants={STAGGER_CHILD_VARIANTS}
        >
          {t("welcome.subtitle")}
        </motion.p>
        <motion.div
          variants={STAGGER_CHILD_VARIANTS}
        >
          <Button
            className="px-10 text-base font-medium"
            onClick={() =>
              router.push({
                pathname: "/welcome",
                query: {
                  type: "next",
                },
              })
            }
          >
            {t("welcome.getStarted")}
          </Button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
