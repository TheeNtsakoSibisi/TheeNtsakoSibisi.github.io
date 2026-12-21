export default {
  // The GitHub workflow sets SITE_URL automatically when it publishes.
  url: (process.env.SITE_URL || "http://localhost:8095").replace(/\/$/, ""),
  name: "Ntsako Sibisi",
  role: "Full Stack Java Engineer and Technical Writer",
  place: "Johannesburg, South Africa",
  description:
    "Ntsako Sibisi is a full stack Java engineer and technical writer in Johannesburg, South Africa, writing about AI, automation, digital transformation and online learning.",
  orcid: "https://orcid.org/0009-0000-3436-8610",
  linkedin: "https://za.linkedin.com/in/ntsako-sibisi-b88555b2",
  ntsumo: "https://ntsumo.co.za/",
  substack: "https://ntsakosibisi.substack.com/",
  topics: [
    "Fourth Industrial Revolution", "Online learning", "Digital transformation",
    "Artificial intelligence", "Business process automation",
    "Full stack development", "Java", "Technical writing",
  ],
};
