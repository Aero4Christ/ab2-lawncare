// Central content for the AB² Lawncare & Landscape landing page.
// All facts sourced from the brand profile, company info, and Google reviews.

export const business = {
  name: "AB² Lawncare & Landscape",
  shortName: "AB²",
  tagline: "Faithfully Caring for God's Creation.",
  city: "Wichita Falls",
  state: "TX",
  phoneDisplay: "(940) 781-1026",
  phoneHref: "tel:+19407811026",
  email: "anthonybasil0709@gmail.com",
  emailHref: "mailto:anthonybasil0709@gmail.com",
  owners: ["Anthony Basilio", "Andrei Basilio"],
  facebook:
    "https://www.facebook.com/search/top?q=AB%C2%B2%20Lawncare%20%26%20Landscape",
  googleReviews:
    "https://www.google.com/search?si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOQIUGsVr2uZ9glbnzSRkypocHJJHK02a4Lw_s0eroruNfSFbn6v36cYOexKTRDIF-lLlXGQJ5ZZzv2J-chyIoAP3z7FEYS_QXTBYErvWuSjqznwhRg%3D%3D&q=AB%C2%B2+Lawncare+%26+Landscape+Reviews",
} as const;

export const serviceArea = [
  "Wichita Falls",
  "Holliday",
  "Iowa Park",
  "Henrietta",
  "Burkburnett",
];

export type Service = {
  title: string;
  blurb: string;
  items: string[];
  icon: "mower" | "leaf" | "broom" | "sprout";
};

export const services: Service[] = [
  {
    title: "Lawn Maintenance",
    blurb:
      "Crisp, consistent cuts that keep your property looking sharp all season long.",
    items: ["Weekly Mowing", "Edging", "Trimming", "Blowing"],
    icon: "mower",
  },
  {
    title: "Landscaping",
    blurb:
      "Thoughtful installs that transform tired yards into spaces you're proud of.",
    items: ["Landscape Installation", "Mulch", "Decorative Rock", "Flower Beds"],
    icon: "leaf",
  },
  {
    title: "Property Cleanup",
    blurb:
      "Seasonal resets and storm recovery that clear the mess and restore the curb appeal.",
    items: ["Seasonal Cleanup", "Leaf Removal", "Storm Cleanup", "Overgrowth Clearing"],
    icon: "broom",
  },
  {
    title: "Enhancements",
    blurb:
      "The finishing touches that take a yard from maintained to remarkable.",
    items: ["Sod Installation", "Shrub Trimming", "Landscape Renovation"],
    icon: "sprout",
  },
];

export const coreValues = [
  { name: "Faith", note: "Guides how we treat people and conduct business." },
  { name: "Integrity", note: "We do what we say we will do." },
  { name: "Excellence", note: "Every property deserves our best work." },
  { name: "Stewardship", note: "We care for the land responsibly and respectfully." },
  { name: "Reliability", note: "We show up and follow through." },
  { name: "Service", note: "We put people first and exceed expectations." },
];

// Interactive before/after pairs (true separate photos)
export const transformations = [
  {
    label: "Overgrowth Cleared",
    before: "/work/overgrowth-before.jpg",
    after: "/work/overgrowth-after.jpg",
    note: "Dead growth removed and beds cleaned back to bare, tidy edges.",
  },
  {
    label: "Rock Bed Install",
    before: "/work/rockbed-before.jpg",
    after: "/work/rockbed-after.jpg",
    note: "A patchy fence line reworked into a clean decorative rock bed.",
  },
];

// Pre-composited before/after gallery shots (already labeled + watermarked)
export const gallery = [
  { src: "/work/lawn-transformation.jpg", label: "Lawn Transformation" },
  { src: "/work/yard-transformation.jpg", label: "Yard Transformation" },
  { src: "/work/commercial-mowing.jpg", label: "Commercial Mowing" },
  { src: "/work/mulch.jpg", label: "Mulch & Bed Refresh" },
  { src: "/work/leaf-cleanup.jpg", label: "Walkway Cleanup" },
];

export const videos = [
  {
    label: "Precision Edging",
    mp4: "/videos/edging.mp4",
    webm: "/videos/edging.webm",
    poster: "/videos/edging.jpg",
  },
  {
    label: "Detail Trimming",
    mp4: "/videos/edging2.mp4",
    webm: "/videos/edging2.webm",
    poster: "/videos/edging2.jpg",
  },
  {
    label: "The Finished Cut",
    mp4: "/videos/finished.mp4",
    webm: "/videos/finished.webm",
    poster: "/videos/finished.jpg",
  },
];

export type Review = {
  name: string;
  when: string;
  text: string;
  localGuide?: boolean;
};

export const reviews: Review[] = [
  {
    name: "Lisa Stein",
    when: "2 weeks ago",
    text: "Anthony and his team were very accommodating and professional with my sod project. I appreciated the great communication and skill. He was even so kind to pick up the sod from Smith's and return what wasn't needed. Looking forward to the next project!",
  },
  {
    name: "Jared Elkins",
    when: "2 months ago",
    localGuide: true,
    text: "I'm into my second year using them. On time. Complete work. Sends pictures when done. Does the leaves, weeds, and sticks! Highly recommended using them!",
  },
  {
    name: "Bruce Meek",
    when: "2 months ago",
    text: "Been using the guys for over a year now. They are fantastic. They do a wonderful job, communicate well, are very respectful and have great rates.",
  },
  {
    name: "Max Wienke",
    when: "4 weeks ago",
    text: "I couldn't be more impressed! These guys do great work, my yard always looks amazing! What really stood out was their work ethic and reliability. They're always willing to do different jobs around the yard aside from lawn care.",
  },
  {
    name: "Amy Kestler",
    when: "a month ago",
    text: "HIGHLY RECOMMEND. Very reasonable and went above and beyond as my dogs made a mess and I was not able to get to it in time. Very professional as well. Came well prepared. I recommend getting out on their schedule.",
  },
  {
    name: "Robert Doley",
    when: "4 weeks ago",
    text: "These guys do an amazing job! They make our yard look the best it has ever looked. On top of that they're amazing human beings as well!",
  },
  {
    name: "K Jones",
    when: "4 weeks ago",
    localGuide: true,
    text: "Amazing and very efficient job! Had an unexpected need for lawn care and they delivered in a timely and professional manner! Recommend!!!",
  },
  {
    name: "Vanessa Rodríguez",
    when: "a month ago",
    text: "Really good communication, and punctuality, fair price and reliability and also a great job. Highly recommend this company.",
  },
  {
    name: "Shawn Groves",
    when: "4 weeks ago",
    text: "Great lawn care service! Dependable, Professional. The best out there — just give them a call and see for yourself!!",
  },
  {
    name: "Maira Guerrero",
    when: "a month ago",
    text: "AB lawn left our house looking so great! Quick and fast booking.",
  },
  {
    name: "Larry “LB” Berger",
    when: "a month ago",
    text: "I am pleased with the work they provided. Many thanks for your timely response and the job you did. I would use again.",
  },
  {
    name: "Robert Jones",
    when: "a month ago",
    text: "Well mannered and good work ethics.",
  },
];

export const stats = [
  { value: "5.0", label: "Star rating" },
  { value: "12+", label: "5-star reviews" },
  { value: "5", label: "Towns served" },
  { value: "2", label: "Brothers, one standard" },
];

export const serviceOptions = [
  "Weekly Mowing",
  "Landscaping / Beds",
  "Mulch or Decorative Rock",
  "Sod Installation",
  "Seasonal / Leaf Cleanup",
  "Storm or Overgrowth Cleanup",
  "Something else",
];
