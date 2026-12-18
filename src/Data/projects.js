import cabin from '../assets/cabin.webp'
import skyline from '../assets/skyline.webp'
import listings from '../assets/listings.webp'
import weather from '../assets/weather-app.webp'
import { profile } from './profile'

export const projects = [
  {
    title: 'Wanderlust',
    art: cabin,
    screenshot: listings,
    alt: 'Wanderlust listings page with accommodation photos, rates and category filters',
    type: 'Full-stack web app',
    summary:
      'A vacation rental platform where travelers can browse stays and hosts can publish and manage listings.',
    tools: ['Node.js', 'Express', 'MongoDB', 'EJS'],
    details: [
      'I separated listing routes, database models and EJS views so a change to the page layout wouldn’t affect how a listing is stored.',
      'I used Passport and cookie-based sessions for sign-in. Hosts get feedback after creating, editing or deleting a listing.',
      'Joi validates incoming listing data before it reaches MongoDB, and shared error handling keeps failed requests consistent.',
    ],
    link: profile.github + '/Wanderlust',
    action: 'View source',
  },
  {
    title: 'Weather Predictor',
    art: skyline,
    screenshot: weather,
    alt: 'Weather dashboard showing the temperature, humidity and wind speed in Tempe',
    type: 'Frontend web app',
    summary:
      'A city search dashboard that shows current temperature, humidity and wind speed at a glance.',
    tools: ['JavaScript', 'HTML', 'CSS', 'REST API'],
    details: [
      'I built the city search with plain JavaScript. An asynchronous request fetches current conditions and updates the dashboard without a page reload.',
      'The weather icon reflects the reported conditions. Temperature and city take priority on small screens, with wind and humidity side by side below.',
      'If the weather service can’t find a city, the search field stays available so the visitor can correct the name and try again.',
    ],
    link: 'https://tubular-seahorse-77f9a2.netlify.app/',
    action: 'Live demo',
  },
]
