import gabrielImg from '../assets/images/dentist_dr_gabriel_1788020829136.jpg';
import camilaImg from '../assets/images/dentist_dra_camila_1788020839976.jpg';
import lucasImg from '../assets/images/dentist_dr_lucas_1788020884188.jpg';
import helenaImg from '../assets/images/dentist_dra_helena_1788020894127.jpg';

// Note: To make the project fully independent, these images should be moved to the public folder. 
// We are referencing the generated artifacts for now.

export const dentists = [
  {
    id: 'gabriel',
    name: 'Dr. Gabriel Vance',
    role: 'Implantodontia & Estética',
    cro: 'CRO-SP 12345',
    education: 'Doutor pela USP, Fellowship em Harvard',
    bio: 'Especialista em reabilitação oral complexa e implantes dentários. Combina arte e precisão matemática para construir sorrisos perfeitos e naturais.',
    image: gabrielImg,
    rating: 5,
    patientsTreated: '3.5k+'
  },
  {
    id: 'camila',
    name: 'Dra. Camila Alencar',
    role: 'Lentes de Contato & Odontologia Estética',
    cro: 'CRO-SP 54321',
    education: 'Especialista pela ABO, Pós-graduada na NYU',
    bio: 'Focada no design do sorriso e lentes de contato dental ultra-finas. Sua abordagem é meticulosa, visando resultados radiantes e minimamente invasivos.',
    image: camilaImg,
    rating: 5,
    patientsTreated: '2.8k+'
  },
  {
    id: 'lucas',
    name: 'Dr. Lucas Ferreira',
    role: 'Ortodontia & Invisalign Doctor',
    cro: 'CRO-SP 98765',
    education: 'Mestre em Ortodontia, Top Doctor Invisalign',
    bio: 'Pioneiro em tratamentos ortodônticos invisíveis e de alta tecnologia. Transforma a oclusão e o sorriso de forma rápida, confortável e discreta.',
    image: lucasImg,
    rating: 4.9,
    patientsTreated: '4.2k+'
  },
  {
    id: 'helena',
    name: 'Dra. Helena Santos',
    role: 'Endodontia Avançada & Microcirurgia',
    cro: 'CRO-SP 65432',
    education: 'Doutora em Endodontia, Treinamento no Penn Dental',
    bio: 'Referência em tratamentos de canal sem dor usando microscopia de alta potência. Salva dentes que muitos considerariam perdidos, com máximo conforto.',
    image: helenaImg,
    rating: 5,
    patientsTreated: '5.1k+'
  }
];
