import depot360Fleet from '../assets/project screenshots/depot360/fleet-dashboard.webp';
import depot360Charger from '../assets/project screenshots/depot360/charger-dashboard.webp';
import grubbrr from '../assets/project screenshots/grubbrr.webp';
import clickEat1 from '../assets/project screenshots/click-eat/click-eat1.webp';
import clickEat2 from '../assets/project screenshots/click-eat/click-eat2.webp';
import clickEat3 from '../assets/project screenshots/click-eat/click-eat3.webp';
import clickEat4 from '../assets/project screenshots/click-eat/click-eat4.webp';
import clickEat5 from '../assets/project screenshots/click-eat/click-eat5.webp';
import clickEat6 from '../assets/project screenshots/click-eat/click-eat6.webp';
import ems from '../assets/project screenshots/EMS.webp';
import wellness from '../assets/project screenshots/wellness.webp';
import motive81 from '../assets/project screenshots/motive8/motive81.webp';
import motive82 from '../assets/project screenshots/motive8/motive82.webp';
import motive83 from '../assets/project screenshots/motive8/motive83.webp';
import motive84 from '../assets/project screenshots/motive8/motive84.webp';
import motive85 from '../assets/project screenshots/motive8/motive85.webp';
import itsmycab from '../assets/project screenshots/itsmycab1.webp';

export type Sector = 'All' | 'Food & Hospitality' | 'Industrial IoT' | 'HealthTech' | 'Mobility' | 'EV Infrastructure';

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  sector: Exclude<Sector, 'All'>;
  tech: string[];
  screenshots?: string[];
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    id: 'fleet-management',
    name: 'Fleet Management',
    tagline: 'EV Fleet Operations Platform',
    description:
      'An enterprise EV fleet management platform built as a Micro Frontend (MFE) architecture. Covers fleet dashboards (vehicle data), charger dashboards (real-time charger status and power values), a live depot map with parking-spot-level visibility, and a driver portal for home charging reimbursement.',
    sector: 'EV Infrastructure',
    tech: ['Angular', 'TypeScript', 'MapTiler', 'WebSockets', 'MFE', 'RxJS'],
    screenshots: [depot360Fleet, depot360Charger],
    liveUrl: 'https://news.siemens.com/en-us/siemens-unveils-depot360-us-fleet-operations/',
  },
  {
    id: 'grubber',
    name: 'Grubber',
    tagline: 'Kiosk Software System for Restaurants',
    description:
      'A self-service kiosk application for food ordering in restaurants. Eliminates long lines, frees up staff time, and delivers a fully custom-designed ordering experience on GRUBBRR kiosk hardware.',
    sector: 'Food & Hospitality',
    tech: ['Angular', 'TypeScript', 'WebSQL', 'SCSS'],
    screenshots: [grubbrr],
    liveUrl: "https://grubbrr.com/products/self-ordering-kiosk-machine/"
  },
  {
    id: 'click-eat',
    name: 'Click-Eat',
    tagline: 'Online Food Ordering & Table Booking',
    description:
      'A multi-role restaurant platform for owners, customers, sales teams, and business managers. Customers can search restaurants by cuisine, order for delivery or pick-up, and book a table via an interactive seating chart designed by the restaurant itself.',
    sector: 'Food & Hospitality',
    tech: ['Angular', 'Node.js', 'MongoDB', 'Express', 'GoJS'],
    screenshots: [clickEat1, clickEat2, clickEat3, clickEat4, clickEat5, clickEat6],
    liveUrl: 'https://www.click-eat.co.uk/',
  },
  {
    id: 'ems',
    name: 'EMS',
    tagline: 'Environmental Monitoring System',
    description:
      'An IoT application for real-time monitoring of environmental parameters (temperature, humidity, grain, and pressure) collected live from distributed sensors. Users can view live trend charts and download historical reports in multiple formats.',
    sector: 'Industrial IoT',
    tech: ['Angular', 'TypeScript', 'CanvasJS', 'WebSockets'],
    screenshots: [ems],
  },
  {
    id: 'wellness',
    name: 'Wellness',
    tagline: 'Fitness Tracking Application',
    description:
      'A cross-platform health tracking app for web and mobile. Users can set fitness goals, manage events, and sync data from third-party platforms like Google Fit and Fitbit, giving them a unified view of their health activity.',
    sector: 'HealthTech',
    tech: ['Ionic', 'TypeScript', 'Fitbit API'],
    screenshots: [wellness],
  },
  {
    id: 'motive8',
    name: 'Motive8',
    tagline: 'Gym Induction Management System',
    description:
      'A booking and management platform for gym inductions across multiple locations. Three role types: Admin, Trainer, and Customer. Customers can book sessions and make payments; cancellations trigger automatic refunds via Stripe.',
    sector: 'HealthTech',
    tech: ['Angular', 'TypeScript', 'Stripe'],
    screenshots: [motive81, motive82, motive83, motive84, motive85],
    liveUrl: 'https://bookings.m8group.co.uk/',
  },
  {
    id: 'itsmycab',
    name: 'ItsMyСab',
    tagline: 'Operator Panel for Car Rental Services',
    description:
      'A comprehensive operator dashboard for car rental management. Covers inventory (cabs, drivers, garages), bookings, dynamic rate management, and a visual booking calendar. Integrates Google Maps for city-wise area visualization and custom map overlays.',
    sector: 'Mobility',
    tech: ['AngularJS', 'PHP Laravel', 'Google Maps API'],
    screenshots: [itsmycab],
  },
];

export const sectors: Sector[] = ['All', 'EV Infrastructure', 'Food & Hospitality', 'Industrial IoT', 'HealthTech', 'Mobility'];

export const sectorMeta: Record<Exclude<Sector, 'All'>, { color: string; bg: string; border: string; dot: string }> = {
  'Food & Hospitality': { color: 'text-orange-800', bg: 'bg-orange-50', border: 'border-orange-200', dot: 'bg-orange-500' },
  'Industrial IoT':     { color: 'text-lime-800',   bg: 'bg-lime-50',   border: 'border-lime-200',   dot: 'bg-lime-600'   },
  'HealthTech':         { color: 'text-purple-800', bg: 'bg-purple-50', border: 'border-purple-200', dot: 'bg-purple-500' },
  'Mobility':           { color: 'text-blue-800',   bg: 'bg-blue-50',   border: 'border-blue-200',   dot: 'bg-blue-500'   },
  'EV Infrastructure':  { color: 'text-teal-800',   bg: 'bg-teal-50',   border: 'border-teal-200',   dot: 'bg-teal-600'   },
};
