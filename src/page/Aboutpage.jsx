import React from "react";
import { FaLongArrowAltRight } from "react-icons/fa";

const Aboutpage = () => {
  const about = [
    {
      number: "01",
      sub: "Prove every project",
      body: "Our Non-profit Organisation delivers transparent and accountable results for every project we undertake.",
      link: "See Proof",
    },
    {
      number: "02",
      sub: "Open book",
      body: "We firmly believe in transparency and strive to maintain an open book approach with all stakeholders.",
      link: "See Proof",
    },
    {
      number: "03",
      sub: "Local partnerships",
      body: "Building strong relationships with the community is vital and we work closely with local partners.",
      link: "See Proof",
    },
  ];

  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <div
        className="
        max-w-7xl
        mx-auto
        -mt-20
        rounded-3xl
        bg-amber-200
        overflow-hidden
      "
      >
        <div
          className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          divide-y
          lg:divide-y-0
          lg:divide-x
        "
        >
          {about.map((a, index) => (
            <div key={index} className="p-8 lg:p-10 space-y-4">
              <h1 className="text-3xl font-bold text-gray-500">{a.number}</h1>

              <h3 className="text-xl font-semibold">{a.sub}</h3>

              <p className="text-gray-700 leading-relaxed">{a.body}</p>

              <div className="flex items-center gap-2 font-bold cursor-pointer">
                <span>{a.link}</span>
                <FaLongArrowAltRight />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Aboutpage;