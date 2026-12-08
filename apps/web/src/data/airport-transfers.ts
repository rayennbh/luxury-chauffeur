import type { TransferQuestion } from "@/components/airport-transfer-faq";

type AirportTransfer = {
  slug: string;
  title: string;
  description: string;
  pickup: string;
  airportName: string;
  pickupPath?: string;
  destination: string;
  destinationPath: string;
  intro: string;
  arrival: { heading: string; details: string };
  luggage: string;
  meetingPointAnswer?: string;
  arrivalGuide?: { href: string; label: string };
  quoteDetails?: string;
  questions: TransferQuestion[];
};

const niceAirport = {
  pickup: "Nice Côte d’Azur Airport (NCE)",
  airportName: "Nice Airport",
};

export const airportTransfers: AirportTransfer[] = [
  {
    slug: "nice-airport-to-monaco",
    title: "Nice Airport to Monaco Private Transfer",
    description: "Travel from Nice Airport to a Monte-Carlo hotel or a yacht at Port Hercule. Arrange the terminal meeting point, marina drop-off and return flight pickup.",
    ...niceAirport,
    pickupPath: "/nice",
    destination: "Monaco",
    destinationPath: "/monaco",
    intro: "Arrange a chauffeur from Nice Côte d’Azur Airport to a hotel in Monte-Carlo, a residence in Monaco or a meeting point near Port Hercule.",
    arrival: {
      heading: "Hotel and port drop-offs",
      details: "For hotel drop-offs in Monte-Carlo, share the hotel name and the entrance your chauffeur should use. For Port Hercule, send the yacht name and berth number if known, and confirm the vehicle meeting point with your yacht contact.",
    },
    luggage: "Share your passenger and luggage counts. Mention extra bags or a child seat request so the team can confirm a suitable vehicle.",
    quoteDetails: "For a transfer from Nice Airport to a yacht in Monaco, share your flight number and the name of the port. Before leaving the terminal, confirm the meeting point on the quay with your onboard contact.",
    questions: [
      {
        question: "How do I arrange a transfer during a Monaco event?",
        answer: "Share the venue and the time you need to arrive. If access around the venue is restricted, agree on a pickup or drop-off point with the team before you travel.",
      },
      {
        question: "Can I request a return transfer from Monaco to Nice Airport?",
        answer: "Include your Monaco pickup address, flight number and departure time when you request the return journey.",
      },
    ],
  },
  {
    slug: "nice-airport-to-saint-tropez",
    title: "Nice Airport to Saint-Tropez Private Transfer",
    description: "Plan your transfer from Nice Airport to a Saint-Tropez villa or a Pampelonne beach restaurant. Coordinate your arrival with check-in or a lunch reservation.",
    ...niceAirport,
    pickupPath: "/nice",
    destination: "Saint-Tropez",
    destinationPath: "/saint-tropez",
    intro: "Plan a private transfer from Nice Côte d’Azur Airport to a hotel or villa in Saint-Tropez, or to an address in Ramatuelle or Pampelonne.",
    arrival: {
      heading: "Villa and beach drop-offs",
      details: "For a villa, share the street address and any useful entrance or gate instructions. For Pampelonne, include the beach venue name and its entrance if you know it.",
    },
    luggage: "List suitcases, strollers and any other large items alongside your passenger count so the team can check vehicle capacity.",
    quoteDetails: "If you arrive at Nice Airport before your villa in Saint-Tropez is ready, check when the host can receive your bags. Give your chauffeur that time and the agreed entrance when arranging pickup.",
    questions: [
      {
        question: "What if I have a restaurant reservation after landing?",
        answer: "If you are heading straight from Nice Airport to a beach restaurant in Pampelonne, send the restaurant entrance and reservation time. Ask the venue where you can leave your bags, and allow time for baggage collection and summer traffic.",
      },
      {
        question: "Can I request a transfer back to Nice Airport?",
        answer: "Send your Saint-Tropez pickup address and departure flight time. Include any stops you want to arrange on the way.",
      },
    ],
  },
  {
    slug: "geneva-airport-to-courchevel",
    title: "Geneva Airport to Courchevel Private Transfer",
    description: "Arrange a private transfer from Geneva Airport to your Courchevel chalet. Confirm the airport meeting point, ski bag space and drop-off in your resort village.",
    pickup: "Geneva Airport (GVA)",
    airportName: "Geneva Airport",
    destination: "Courchevel",
    destinationPath: "/courchevel",
    intro: "Arrange a private transfer from Geneva Airport to your hotel or chalet in Courchevel. Share your resort address and ski luggage when requesting a quote.",
    arrival: {
      heading: "Hotel and chalet drop-offs",
      details: "Share the hotel or chalet name, the village (such as Courchevel 1850 or Moriond) and the full address. If vehicle access is restricted, confirm the drop-off point with your accommodation.",
    },
    luggage: "List your suitcases, ski bags and snowboards separately. Include any child seat requirements so the team can confirm capacity for the whole group.",
    meetingPointAnswer: "Share your flight number and arrival time when you request a quote. Tell us if you plan to meet in the France Sector. If you are unsure which sector to use, confirm the meeting point with your chauffeur before you travel.",
    arrivalGuide: {
      href: "https://www.gva.ch/fr/passagers/preparation-voyage/informations-generales/secteur-france",
      label: "France Sector information from Genève Aéroport",
    },
    quoteDetails: "For a quote, send your flight number and arrival time, the chalet or hotel address and village, and separate counts for passengers, suitcases and ski bags. If you need a return to Geneva, include the pickup address and departure flight.",
    questions: [
      {
        question: "What should I tell my chauffeur if my chalet has restricted vehicle access?",
        answer: "Ask your host where vehicles can stop and send the chauffeur that address along with the chalet name and village. If someone is meeting you with the keys, share your check-in window and agree on how to update your host once you leave the airport.",
      },
      {
        question: "Can snow affect the pickup or arrival time?",
        answer: "Mountain weather and road conditions can affect the journey. Share any check-in deadline and confirm the pickup arrangements and winter equipment with the team before travel.",
      },
      {
        question: "Can I book a return journey to Geneva Airport?",
        answer: "For the return from Courchevel to Geneva Airport, give your driver the village, chalet pickup point and the time your airline asks you to reach the terminal. Mention any ski rental stop before agreeing on a departure time.",
      },
    ],
  },
  {
    slug: "lyon-airport-to-courchevel",
    title: "Lyon Airport to Courchevel Private Transfer",
    description: "Plan a private transfer from Lyon Saint-Exupéry Airport to Courchevel. Tell your driver where you are staying, how many skis you have and when you fly back.",
    pickup: "Lyon Saint-Exupéry Airport (LYS)",
    airportName: "Lyon Airport",
    destination: "Courchevel",
    destinationPath: "/courchevel",
    intro: "Arrange a private transfer from Lyon Saint-Exupéry Airport to your hotel or chalet in Courchevel. Share your flight number, resort address and ski luggage for a quote.",
    arrival: {
      heading: "Hotel and chalet drop-offs",
      details: "Include the village and the full address. Ask your accommodation provider about the best meeting point if the chalet has restricted vehicle access.",
    },
    luggage: "List your suitcases, ski bags and snowboards separately. Include any child seat requirements so the team can confirm capacity for the whole group.",
    quoteDetails: "When booking a transfer from Lyon Airport, tell your driver if you are collecting skis as well as suitcases. Agree where to meet after baggage collection and give the village name as well as the chalet address.",
    questions: [
      {
        question: "Can I request a return transfer to Lyon Airport?",
        answer: "Share your hotel or chalet pickup address, your departure time and the flight number. Your chauffeur can confirm the pickup time before you book.",
      },
    ],
  },
];
