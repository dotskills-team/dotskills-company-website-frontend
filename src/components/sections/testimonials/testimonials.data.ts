export interface TestimonialClient {
  id: number;

  name: string;
  designation: string;

  company: string;
  companyLogo: string;

  country: string;
  countryFlag: string;

  image: string;

  review: string;

  rating: number;

  projectUrl: string;
}

export interface TestimonialGroup {
  id: number;

  clients: [TestimonialClient, TestimonialClient];
}

export const testimonials: TestimonialGroup[] = [
  {
    id: 1,

    clients: [
      {
        id: 1,

        name: "John Boman",

        designation: "Product Manager",

        company: "Lexplore",

        companyLogo:
          "/testimonials/logos/lexplore.svg",

        country: "Sweden",

        countryFlag:
          "/images/testimonials/flags/sweden.svg",

        image:
          "/testimonials/Amber.png",

        rating: 5,

        projectUrl: "#",

        review:
          "The dotSkills team delivered an outstanding product with exceptional attention to detail. Communication was smooth throughout the project, deadlines were always met, and the final solution exceeded our expectations.",
      },

      {
        id: 2,

        name: "Tamas Pataky",

        designation: "Head of Product",

        company: "Stormcore",

        companyLogo:
          "/images/testimonials/logos/stromcore.svg",

        country: "Canada",

        countryFlag:
          "/images/testimonials/flags/canada.svg",

        image:
          "/testimonials/jack.png",

        rating: 5,

        projectUrl: "#",

        review:
          "Working with dotSkills was an excellent experience. Their development process was organized, transparent and highly collaborative.",
      },
    ],
  },

  {
    id: 2,

    clients: [
      {
        id: 3,

        name: "Sarah Johnson",

        designation: "Founder",

        company: "Nova Digital",

        companyLogo:
          "/images/testimonials/logos/nova.svg",

        country: "United Kingdom",

        countryFlag:
          "/images/testimonials/flags/uk.svg",

        image:
          "/testimonials/Reed.png",

        rating: 5,

        projectUrl: "#",

        review:
          "From UI/UX design to deployment every step was handled professionally. The team transformed our vision into a premium product.",
      },

      {
        id: 4,

        name: "Michael Brown",

        designation: "CEO",

        company: "CloudStack",

        companyLogo:
          "/images/testimonials/logos/cloudstack.svg",

        country: "United States",

        countryFlag:
          "/images/testimonials/flags/usa.svg",

        image:
          "/testimonials/Sophia.png",

        rating: 5,

        projectUrl: "#",

        review:
          "Performance, scalability and user experience were first-class. The project exceeded every expectation we had.",
      },
    ],
  },

  
];