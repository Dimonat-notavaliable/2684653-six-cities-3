import { Offer } from '../types/offer';
import { Cities } from '../const';

export const offers: Offer[] = [
  {
    id: 'dc77a629-8900-4587-9be6-55b7b1004389',
    title: 'Nice, cozy, warm big bed apartment',
    type: 'apartment',
    price: 117,
    previewImage: 'https://15.design.htmlacademy.pro/static/hotel/11.jpg',
    city: Cities[3],
    location: {
      latitude: 52.3909553943508,
      longitude: 4.85309666406198,
      zoom: 16
    },
    isFavorite: false,
    isPremium: false,
    rating: 2.8,
    description: 'A quiet cozy and picturesque that hides behind a a river by the unique lightness of Amsterdam.',
    bedrooms: 3,
    goods: ['Heating'],
    host: {
      name: 'Oliver Conner',
      avatarUrl: 'https://url-to-image/image.png',
      isPro: false
    },
    images: ['https://url-to-image/image.png'],
    maxAdults: 4
  },
  {
    id: 'd8f2430f-4f3a-4d48-a25d-de1599035a3b',
    title: 'The house among olive ',
    type: 'house',
    price: 374,
    previewImage: 'https://15.design.htmlacademy.pro/static/hotel/14.jpg',
    city: Cities[3],
    location: {
      latitude: 52.3609553943508,
      longitude: 4.85309666406198,
      zoom: 16
    },
    isFavorite: false,
    isPremium: true,
    rating: 2,
    description: 'A quiet cozy and picturesque that hides behind a a river by the unique lightness of Amsterdam.',
    bedrooms: 3,
    goods: ['Heating'],
    host: {
      name: 'Oliver Conner',
      avatarUrl: 'https://url-to-image/image.png',
      isPro: false
    },
    images: ['https://url-to-image/image.png'],
    maxAdults: 4
  },
  {
    id: '38a60caf-beff-4af0-bf4d-66ed60e237cd',
    title: 'The Joshua Tree House',
    type: 'hotel',
    price: 258,
    previewImage: 'https://15.design.htmlacademy.pro/static/hotel/3.jpg',
    city: Cities[3],
    location: {
      latitude: 52.3909553943508,
      longitude: 4.929309666406198,
      zoom: 16
    },
    isFavorite: true,
    isPremium: false,
    rating: 3.8,
    description: 'A quiet cozy and picturesque that hides behind a a river by the unique lightness of Amsterdam.',
    bedrooms: 3,
    goods: ['Heating'],
    host: {
      name: 'Oliver Conner',
      avatarUrl: 'https://url-to-image/image.png',
      isPro: true
    },
    images: ['https://url-to-image/image.png'],
    maxAdults: 4
  },
  {
    id: 'f9f86610-0d5f-48b9-bcf3-d20c2425ce45',
    title: 'Amazing and Extremely Central Flat',
    type: 'room',
    price: 203,
    previewImage: 'https://15.design.htmlacademy.pro/static/hotel/9.jpg',
    city: Cities[3],
    location: {
      latitude: 52.3809553943508,
      longitude: 4.939309666406198,
      zoom: 16
    },
    isFavorite: true,
    isPremium: false,
    rating: 3.5,
    description: 'A quiet cozy and picturesque that hides behind a a river by the unique lightness of Amsterdam.',
    bedrooms: 3,
    goods: ['Heating'],
    host: {
      name: 'Oliver Conner',
      avatarUrl: 'https://url-to-image/image.png',
      isPro: true
    },
    images: ['https://url-to-image/image.png'],
    maxAdults: 4
  },
  {
    id: 'dc77a629-8900-4587-9be6-55b7b1004381',
    title: 'Nice, cozy, warm Paris bed apartment',
    type: 'apartment',
    price: 117,
    previewImage: 'https://15.design.htmlacademy.pro/static/hotel/11.jpg',
    city: Cities[0],
    location: {
      latitude: 48.8567,
      longitude: 2.3522,
      zoom: 16
    },
    isFavorite: false,
    isPremium: false,
    rating: 2.8,
    description: 'A quiet cozy and picturesque that hides behind a a river by the unique lightness of Amsterdam.',
    bedrooms: 3,
    goods: ['Heating'],
    host: {
      name: 'Oliver Conner',
      avatarUrl: 'https://url-to-image/image.png',
      isPro: false
    },
    images: ['https://url-to-image/image.png'],
    maxAdults: 4
  },
  {
    id: 'dc77a629-8900-4587-9be6-55b7b1004382',
    title: 'Nice, cozy, warm Cologne bed apartment',
    type: 'apartment',
    price: 117,
    previewImage: 'https://15.design.htmlacademy.pro/static/hotel/11.jpg',
    city: Cities[1],
    location: {
      latitude: 50.935173,
      longitude: 6.953101,
      zoom: 16
    },
    isFavorite: false,
    isPremium: false,
    rating: 2.8,
    description: 'A quiet cozy and picturesque that hides behind a a river by the unique lightness of Amsterdam.',
    bedrooms: 3,
    goods: ['Heating'],
    host: {
      name: 'Oliver Conner',
      avatarUrl: 'https://url-to-image/image.png',
      isPro: false
    },
    images: ['https://url-to-image/image.png'],
    maxAdults: 4
  },
];
