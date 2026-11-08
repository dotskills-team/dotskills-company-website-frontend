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
        name: "Mohammad Fahim",
        designation: "Dhaka",
        company: "",
        companyLogo: "",
        country: "Bangladesh",
        countryFlag: "",
        image: "",
        rating: 5,
        projectUrl: "#",
        review:
          "They understood my requirements perfectly, communicated professionally, and delivered the work on time with great attention to detail.",
      },
      {
        id: 2,
        name: "Parvez Islam",
        designation: "Dhaka",
        company: "",
        companyLogo: "",
        country: "Bangladesh",
        countryFlag: "",
        image: "",
        rating: 5,
        projectUrl: "#",
        review:
          "They communicated clearly, delivered exactly what I needed, and maintained a high level of professionalism throughout the entire process.",
      },
    ],
  },
  {
    id: 2,
    clients: [
      {
        id: 3,
        name: "Nazmul Islam",
        designation: "Chittagong",
        company: "",
        companyLogo: "",
        country: "Bangladesh",
        countryFlag: "",
        image: "",
        rating: 5,
        projectUrl: "#",
        review:
          "They were responsive, detail-oriented, and ensured everything was completed exactly as promised.",
      },
      {
        id: 4,
        name: "Abir Hassan",
        designation: "Chittagong",
        company: "",
        companyLogo: "",
        country: "Bangladesh",
        countryFlag: "",
        image: "",
        rating: 5,
        projectUrl: "#",
        review:
          "Their team was attentive, professional, and made sure every detail was handled just right.",
      },
    ],
  },
];
