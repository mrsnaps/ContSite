import React from 'react';

export default function About() {
  return (
    <main className="app mainContent">
      <h1 className="text-2xl">About Continental Club</h1>
      <p className="mt-4 max-w-prose">
        Continental Club is a curated nightlife collective focused on exclusive experiences,
        elevated hospitality, and unforgettable evenings. We partner with top venues and
        tastemakers to bring a refined, members-first approach to city nightlife.
      </p>

      <section className="mt-6 max-w-prose text-left">
        <h2 className="text-xl">Our Mission</h2>
        <p className="mt-2">
          To create an intimate, elevated nightlife community where guests enjoy personalized
          service, artful programming, and a sense of belonging.
        </p>

        <h2 className="text-xl mt-4">What We Offer</h2>
        <ul className="list-disc ml-6 mt-2">
          <li>Curated events and guest lists</li>
          <li>Priority reservations and table service</li>
          <li>Exclusive member-only experiences</li>
        </ul>
      </section>
    </main>
  );
}