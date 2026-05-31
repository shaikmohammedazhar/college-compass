import type { College } from '@/types/college';
import srmUni1 from '../images/srm uni1.jpg';
import srmUni2 from '../images/srm uni2.png';
import srmUni3 from '../images/srm uni3.jpg';
import srmUni4 from '../images/srm uni4.jpeg';
import bitsGoa1 from '../images/bits goa1.jpg';
import bitsGoa2 from '../images/bits goa2.webp';
import bitsGoa3 from '../images/bits goa3.webp';
import bitsGoa4 from '../images/bits goa4.webp';
import iiitHyderabad1 from '../images/iit hyder1.jpg';
import iiitHyderabad2 from '../images/iit hyder2.jpeg';
import iiitHyderabad3 from '../images/iit hyder3.jpg';
import iiitHyderabad4 from '../images/iit hyder4.jpeg';

import iitBombay from '../images/iit bombay.jpg';
import iitBombay1 from '../images/iit bombay1.jpg';
import iitBombay2 from '../images/iit bombay2.jpg';
import iitBombay3 from '../images/iit bombay3.jpg';
import iitDelhi from '../images/iit delhi.jpg';
import iitMadras from '../images/iit madras.jpg';
import nitTrichy from '../images/nit trichy.jpg';
import bitsPilani from '../images/bits pilani.jpg';
import bitsPilani1 from '../images/bits pilani1.jpg';
import bitsPilani2 from '../images/bits pilani2.jpg';
import bitsPilani3 from '../images/bits pilani3.jpg';
import vitVellore from '../images/vit vellore.jpg';
import srm from '../images/srm.jpeg';
import bitsGoa from '../images/bits goa.jpg';
import iiitHyderabad from '../images/iit hyder.jpg';
import iitDelhi1 from '../images/iit delhi1.jpg';
import iitDelhi2 from '../images/iit delhi2.jpg';
import iitDelhi3 from '../images/iit delhi3.jpg';
import iitMadras1 from '../images/iit madras 1.jpg';
import iitMadras2 from '../images/iit madras 2.jpg';
import iitMadras3 from '../images/iit madras 3.jpg';
import nitTrichy1 from '../images/nit trichy1.jpg';
import nitTrichy2 from '../images/nit trichy2.jpg';
import nitTrichy3 from '../images/nit trichy3.jpg';
import vitVellore1 from '../images/vit vellore1.jpg';
import vitVellore2 from '../images/vit vellore2.jpg';
import vitVellore3 from '../images/vit vellore3.jpg';
export const colleges: College[] = [
  {
    id: 1,
    name: 'IIT Bombay',
    location: 'Mumbai, Maharashtra',
    fees: 280000,
    rating: 4.9,
    placements: '95% placed',
    acceptanceRate: 1,
    yearEstablished: 1958,
    image: iitBombay.src,


    gallery: [
      iitBombay1.src,
      iitBombay2.src,
      iitBombay3.src
    ],
    overview: 'IIT Bombay is one of India’s premier engineering institutes. It is widely respected for research, placements, and a strong student ecosystem. The campus blends academic excellence with innovation-driven programs.',
    courses: ['Computer Science', 'Electrical Engineering', 'Mechanical Engineering', 'Aerospace Engineering'],
    reviews: ['Intense academics with excellent placement support.', 'Wonderful campus life and strong entrepreneurship culture.'],
    placementHighlights: ['Average package ₹32 LPA', 'Top recruiters include Google, Microsoft, Amazon', 'Dedicated career counseling'],
    feeStructure: {
      Tuition: 280000,
      Hostel: 45000,
      Misc: 22000
    }
  },
  {
    id: 2,
    name: 'IIT Delhi',
    location: 'New Delhi',
    fees: 260000,
    rating: 4.8,
    placements: '94% placed',
    acceptanceRate: 1.2,
    yearEstablished: 1961,
    image: iitDelhi.src,
    gallery: [
      iitDelhi1.src,
      iitDelhi2.src,
      iitDelhi3.src
    ],
    overview: 'IIT Delhi offers world-class engineering education with deep corporate ties and research programs. The campus supports strong placement metrics and interdisciplinary learning paths.',
    courses: ['Civil Engineering', 'Computer Science', 'Chemical Engineering', 'Biotechnology'],
    reviews: ['Excellent infrastructure and strong industry connections.', 'Great faculty and peer groups for collaborative learning.'],
    placementHighlights: ['Highest package ₹45 LPA', 'Strong internship pipeline', 'Industry-aligned curriculum'],
    feeStructure: {
      Tuition: 260000,
      Hostel: 40000,
      Misc: 25000
    }
  },
  {
    id: 3,
    name: 'IIT Madras',
    location: 'Chennai, Tamil Nadu',
    fees: 240000,
    rating: 4.8,
    placements: '93% placed',
    acceptanceRate: 1.3,
    yearEstablished: 1959,
    image: iitMadras.src,


    gallery: [
      iitMadras1.src,
      iitMadras2.src,
      iitMadras3.src
    ],
    overview: 'IIT Madras is known for strong research culture and global academic collaborations. Its campus is one of the largest, offering rich student activities, startup support, and a supportive learning environment.',
    courses: ['Materials Science', 'Mechanical Engineering', 'Physics', 'Data Science'],
    reviews: ['Broad exposure to research and entrepreneurship.', 'Calm campus and well-organized student services.'],
    placementHighlights: ['Average package ₹28 LPA', 'Leading recruiters in tech and consulting', 'Strong alumni mentorship'],
    feeStructure: {
      Tuition: 240000,
      Hostel: 42000,
      Misc: 21000
    }
  },
  {
    id: 4,
    name: 'NIT Trichy',
    location: 'Tiruchirappalli, Tamil Nadu',
    fees: 170000,
    rating: 4.5,
    placements: '89% placed',
    acceptanceRate: 5,
    yearEstablished: 1964,
    image: nitTrichy.src,


    gallery: [
      nitTrichy1.src,
      nitTrichy2.src,
      nitTrichy3.src
    ],
    overview: 'NIT Trichy is a top NIT with strong engineering programs, excellent placement support, and a vibrant campus community. It balances academic rigor with an accessible learning environment.',
    courses: ['Computer Science', 'Electrical Engineering', 'Chemical Engineering', 'Architecture'],
    reviews: ['Strong placement record with quality companies.', 'Good campus culture and student activities.'],
    placementHighlights: ['Top package ₹28 LPA', 'High ROI programs', 'Professional development workshops'],
    feeStructure: {
      Tuition: 170000,
      Hostel: 32000,
      Misc: 18000
    }
  },
  {
    id: 5,
    name: 'BITS Pilani',
    location: 'Pilani, Rajasthan',
    fees: 420000,
    rating: 4.6,
    placements: '87% placed',
    acceptanceRate: 2,
    yearEstablished: 1964,
    image: bitsPilani.src,
    gallery: [
      bitsPilani1.src,
      bitsPilani2.src,
      bitsPilani3.src
    ],
    overview: 'BITS Pilani is a leading private institute with a flexible academic structure and strong industry placements. The campus encourages innovation, entrepreneurship, and global exposure.',
    courses: ['Computer Science', 'Electronics', 'MBA', 'Pharmacy'],
    reviews: ['Flexible semester system with good international options.', 'Great campus experience and strong career support.'],
    placementHighlights: ['Average package ₹26 LPA', 'Strong startup recruitment', 'Academic flexibility'],
    feeStructure: {
      Tuition: 420000,
      Hostel: 52000,
      Misc: 26000
    }
  },
  {
    id: 6,
    name: 'VIT Vellore',
    location: 'Vellore, Tamil Nadu',
    fees: 220000,
    rating: 4.2,
    placements: '82% placed',
    acceptanceRate: 10,
    yearEstablished: 1984,
    image: vitVellore.src,
    gallery: [
      vitVellore1.src,
      vitVellore2.src,
      vitVellore3.src
    ],
    overview: 'VIT Vellore is known for strong engineering programs, modern campus facilities, and global partnerships. It drives industry-focused curriculum and professional development for students.',
    courses: ['Computer Science', 'Mechanical Engineering', 'Civil Engineering', 'Bioinformatics'],
    reviews: ['Good placement opportunities with a large recruiter network.', 'Well-maintained campus and supportive faculty.'],
    placementHighlights: ['High internship conversion', 'Dedicated training programs', 'Career readiness courses'],
    feeStructure: {
      Tuition: 220000,
      Hostel: 28000,
      Misc: 16000
    }
  },
  {
    id: 7,
    name: 'SRM Institute',
    location: 'Chennai, Tamil Nadu',
    fees: 195000,
    rating: 4.0,
    placements: '78% placed',
    acceptanceRate: 15,
    yearEstablished: 1985,
    image: srm.src,


    gallery: [
      srmUni1.src,
      srmUni2.src,
      srmUni3.src,
      srmUni4.src
    ],
    overview: 'SRM Institute blends industry-aligned engineering programs with academics and extracurricular learning. It is a popular choice for students seeking strong placement support in southern India.',
    courses: ['Electronics', 'Computer Science', 'Information Technology', 'Management Studies'],
    reviews: ['Strong training for placement readiness.', 'Large campus community with active clubs.'],
    placementHighlights: ['Consistent placement averages', 'Wide employer reach', 'Soft skills training'],
    feeStructure: {
      Tuition: 195000,
      Hostel: 24000,
      Misc: 15000
    }
  },
  {
    id: 8,
    name: 'BITS Goa',
    location: 'Goa',
    fees: 410000,
    rating: 4.4,
    placements: '85% placed',
    acceptanceRate: 4,
    yearEstablished: 2004,
    image: bitsGoa.src,
    gallery: [
      bitsGoa1.src,
      bitsGoa2.src,
      bitsGoa3.src,
      bitsGoa4.src
    ],
    overview: 'BITS Goa offers modern engineering programs with a coastal campus and strong student life. It focuses on research-driven learning, internships, and global exposure.',
    courses: ['Computer Science', 'Civil Engineering', 'Economics', 'Design'],
    reviews: ['Beautiful campus with strong academic support.', 'Good collaborations and community-driven activities.'],
    placementHighlights: ['Strong brand value', 'Good package growth', 'Emerging tech placements'],
    feeStructure: {
      Tuition: 410000,
      Hostel: 39000,
      Misc: 24000
    }
  },
  {
    id: 9,
    name: 'IIIT Hyderabad',
    location: 'Hyderabad, Telangana',
    fees: 310000,
    rating: 4.7,
    placements: '90% placed',
    acceptanceRate: 2.5,
    yearEstablished: 1998,
    image: iiitHyderabad.src,
    gallery: [
      iiitHyderabad1.src,
      iiitHyderabad2.src,
      iiitHyderabad3.src,
      iiitHyderabad4.src
    ],
    overview: 'IIIT Hyderabad is renowned for computer science and interdisciplinary research. The campus emphasizes innovation, startups, and strong placement outcomes in technology roles.',
    courses: ['Computer Science', 'Computational Biology', 'Data Science', 'Cyber Security'],
    reviews: ['Excellent research focus and strong campus support.', 'High quality faculty and project culture.'],
    placementHighlights: ['Average package ₹36 LPA', 'Leaders in AI and software hiring', 'Startup incubator support'],
    feeStructure: {
      Tuition: 310000,
      Hostel: 30000,
      Misc: 19000
    }
  }
];
