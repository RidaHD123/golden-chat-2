
import React from 'react';

export const COLORS = {
  primary: '#FFD700',
  secondary: '#D4AF37',
  accent: '#F9A602',
  background: '#000000',
  darkGray: '#121212',
};

export const VIP_CONTACTS = [
  { id: '1', name: 'King Mohammed VI', username: 'morocco_royal', bio: 'North African royal leader', status: 'premium', avatar: 'https://picsum.photos/seed/m6/200', isVIP: true },
  { id: '2', name: 'King Salman', username: 'saudi_king', bio: 'Gulf economics & leadership', status: 'premium', avatar: 'https://picsum.photos/seed/salman/200', isVIP: true },
  { id: '3', name: 'Sheikh Mohammed bin Rashid', username: 'dubai_vision', bio: 'Innovation & Urban development', status: 'premium', avatar: 'https://picsum.photos/seed/dxb/200', isVIP: true },
  { id: '4', name: 'King Charles III', username: 'buckingham', bio: 'Environment & Commonwealth', status: 'premium', avatar: 'https://picsum.photos/seed/charles/200', isVIP: true },
  { id: '5', name: 'Queen Margrethe II', username: 'danish_royal', bio: 'Scandinavian culture & arts', status: 'premium', avatar: 'https://picsum.photos/seed/queen/200', isVIP: true },
  { id: '6', name: 'King Felipe VI', username: 'spain_royal', bio: 'Mediterranean politics', status: 'premium', avatar: 'https://picsum.photos/seed/felipe/200', isVIP: true },
  { id: '7', name: 'Elon Musk', username: 'elon_musk', bio: 'xAI, Tesla, SpaceX - AI & Space tech', status: 'premium', avatar: 'https://picsum.photos/seed/elon/200', isVIP: true },
  { id: '8', name: 'Sam Altman', username: 'sam_a', bio: 'CEO of OpenAI - AI Ethics', status: 'premium', avatar: 'https://picsum.photos/seed/sam/200', isVIP: true },
  { id: '9', name: 'Mark Zuckerberg', username: 'zuck', bio: 'Meta Founder - Social media & VR', status: 'premium', avatar: 'https://picsum.photos/seed/zuck/200', isVIP: true },
  { id: '10', name: 'Satya Nadella', username: 'satyan', bio: 'CEO of Microsoft - Cloud & Enterprise', status: 'premium', avatar: 'https://picsum.photos/seed/satya/200', isVIP: true },
  { id: '11', name: 'Sundar Pichai', username: 'sundarp', bio: 'CEO of Google - Search & Android', status: 'premium', avatar: 'https://picsum.photos/seed/sundar/200', isVIP: true },
  { id: '12', name: 'Jensen Huang', username: 'jensen_h', bio: 'CEO of NVIDIA - GPU & AI hardware', status: 'premium', avatar: 'https://picsum.photos/seed/jensen/200', isVIP: true },
  { id: '13', name: 'Larry Page', username: 'larry_p', bio: 'Google Co-founder - Innovation', status: 'premium', avatar: 'https://picsum.photos/seed/larry/200', isVIP: true },
  { id: '14', name: 'Sergey Brin', username: 'sergey_b', bio: 'Google Co-founder - AI Research', status: 'premium', avatar: 'https://picsum.photos/seed/sergey/200', isVIP: true },
  { id: '15', name: 'Jeff Bezos', username: 'bezos', bio: 'Amazon Founder - E-commerce & Space', status: 'premium', avatar: 'https://picsum.photos/seed/jeff/200', isVIP: true },
];

export const ICONS = {
  Search: (props: any) => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
  More: (props: any) => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" /></svg>,
  Mic: (props: any) => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>,
  Attach: (props: any) => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>,
  Send: (props: any) => <svg fill="currentColor" viewBox="0 0 24 24" {...props}><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg>,
  Back: (props: any) => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>,
  Phone: (props: any) => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>,
  Video: (props: any) => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>,
};
