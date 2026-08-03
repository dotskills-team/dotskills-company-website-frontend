

"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

interface StepCardProps {
  number: number;
  title: string;
  description: string;
}

export default function StepCard({
  number,
  title,
  description,
}: StepCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      whileHover={{ y: -8 }}
      className="
        group
        relative
        overflow-hidden
        rounded-[28px]
        border
        border-secondary/15
        bg-gradient-to-br
        from-white
        via-secondary/5
        to-white
        p-6
        shadow-md
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-secondary/40
        hover:shadow-2xl
        hover:shadow-secondary/15
      "
    >
      {/* Glow */}

      <div
        className="
          absolute
          -right-10
          -top-10
          h-32
          w-32
          rounded-full
          bg-secondary/10
          blur-3xl
          transition-all
          duration-500
          group-hover:bg-secondary/20
        "
      />

      {/* Top Accent */}

      <div
        className="
          absolute
          left-0
          top-0
          h-1
          w-full
          bg-gradient-to-r
          from-secondary
          via-secondary
          to-secondary/30
        "
      />

      {/* Number */}

      <div className="flex items-center justify-between">

        <div
          className="
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            bg-secondary
            text-base
            font-bold
            text-white
            shadow-lg
            shadow-secondary/30
            transition-transform
            duration-300
            group-hover:scale-110
            group-hover:rotate-6
          "
        >
          {String(number).padStart(2, "0")}
        </div>

        <div
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            bg-secondary/10
            text-secondary
          "
        >
          <Sparkles className="h-5 w-5" />
        </div>

      </div>

      {/* Title */}

      <h3
        className="
          mt-6
          text-xl
          font-bold
          leading-snug
          text-foreground
          transition-colors
          duration-300
          group-hover:text-secondary
        "
      >
        {title}
      </h3>

      {/* Description */}

      <p
        className="
          mt-4
          text-sm
          leading-7
          text-muted-foreground
        "
      >
        {description}
      </p>

      {/* Footer */}

      <div
        className="
          mt-8
          flex
          items-center
          gap-3
          font-semibold
          text-secondary
        "
      >
        <span>Learn More</span>

        <div
          className="
            flex
            h-8
            w-8
            items-center
            justify-center
            rounded-full
            bg-secondary/10
            transition-all
            duration-300
            group-hover:bg-secondary
            group-hover:text-white
          "
        >
          <ArrowUpRight
            className="
              h-4
              w-4
              transition-transform
              duration-300
              group-hover:rotate-45
            "
          />
        </div>

      </div>

      {/* Bottom Decoration */}

      <div
        className="
          absolute
          bottom-0
          left-0
          h-[4px]
          w-0
          bg-secondary
          transition-all
          duration-500
          group-hover:w-full
        "
      />

    </motion.article>
  );
}












// "use client";

// import { motion } from "framer-motion";
// import { ArrowUpRight } from "lucide-react";

// interface StepCardProps {
//   number: number;
//   title: string;
//   description: string;
// }

// export default function StepCard({
//   number,
//   title,
//   description,
// }: StepCardProps) {
//   return (
//     <motion.article
//       initial={{ opacity: 0, y: 30 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: .45 }}
//       whileHover={{ y: -8 }}
//       className="
//         group
//         relative
//         overflow-hidden
//         rounded-3xl
//         border
//         border-primary/10
//         bg-card
//         p-6
//         shadow-sm
//         transition-all
//         duration-300
//         hover:border-primary/30
//         hover:shadow-xl
//       "
//     >
//       {/* Number */}

//       <div
//         className="
//           flex
//           h-12
//           w-12
//           items-center
//           justify-center
//           rounded-full
//           bg-primary
//           text-sm
//           font-bold
//           text-white
//         "
//       >
//         {String(number).padStart(2, "0")}
//       </div>

//       {/* Content */}

//       <h3 className="mt-6 text-xl font-bold">
//         {title}
//       </h3>

//       <p className="mt-3 text-sm leading-7 text-muted-foreground">
//         {description}
//       </p>

//       {/* Footer */}

//       <div
//         className="
//           mt-8
//           flex
//           items-center
//           gap-2
//           font-semibold
//           text-primary
//         "
//       >
//         Learn More

//         <ArrowUpRight
//           className="
//             h-4
//             w-4
//             transition-transform
//             duration-300
//             group-hover:rotate-45
//           "
//         />
//       </div>

//       {/* Top Accent */}

//       <div
//         className="
//           absolute
//           left-0
//           top-0
//           h-1
//           w-full
//           bg-gradient-to-r
//           from-primary
//           to-secondary
//         "
//       />
//     </motion.article>
//   );
// }