export const blogPosts = [
  {
    id: 'bl-1',
    title: 'What "Single-Origin" Actually Means',
    slug: 'what-single-origin-actually-means',
    excerpt: 'A short guide to the term you see on every third coffee bag — and why it matters for flavor.',
    content: `Single-origin simply means the beans in your bag came from one farm, cooperative, or region, rather than being blended across countries. This matters because it lets a roaster showcase the specific character of a place — the citrus brightness of an Ethiopian Yirgacheffe, the chocolatey body of a Brazilian Cerrado.

At Brewhaus, we rotate our single-origin pour-over selection monthly. Each bag is roasted within two weeks of arriving on the menu, and our baristas can walk you through tasting notes before you order. If you've only ever had blends, it's worth trying a single-origin filter coffee side-by-side with your usual espresso drink — the difference is immediate.

Ask your barista what's currently on our single-origin shelf; it changes with the season and what our roaster finds worth sharing.`,
    author: 'In-house Editorial',
    date: '2026-06-02',
    category: 'Coffee Education',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=80',
    readTime: 4,
  },
  {
    id: 'bl-2',
    title: 'Behind the Bar: A Day in the Life of Our Head Roaster',
    slug: 'a-day-in-the-life-of-our-head-roaster',
    excerpt: 'From 5 AM cupping sessions to the final batch of the day — a look at how your beans get made.',
    content: `Our roaster starts before sunrise, cupping the previous day's batch to check for consistency. Roasting is equal parts craft and repetition: the same green beans can taste completely different depending on drum temperature, airflow, and timing.

Every batch that goes out to the bar has passed a taste test that morning. If a roast doesn't meet the bar, it doesn't leave the roastery — full stop. That's part of why the same drink can taste slightly different season to season: we're chasing the best expression of that specific harvest, not a fixed recipe.

Next time you're in, ask to see the roasting log posted by the espresso machine — it lists the origin, roast date, and tasting notes for what's currently in the hopper.`,
    author: 'In-house Editorial',
    date: '2026-05-18',
    category: 'Behind the Scenes',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=1200&q=80',
    readTime: 5,
  },
  {
    id: 'bl-3',
    title: 'Pairing Guide: What to Order With Your Afternoon Coffee',
    slug: 'pairing-guide-afternoon-coffee',
    excerpt: 'Our baristas share their favorite food and drink combinations from the current menu.',
    content: `Pairing food with coffee works a lot like pairing food with wine — you're looking for balance or contrast. A bright, acidic pour-over cuts nicely through something rich like our cheesecake, while a chocolatey mocha pairs beautifully with the toasted, buttery notes of a croissant.

If you're ordering a cappuccino, the milk foam calls for something with a bit of crunch — our chocolate brownie or a fresh cookie both work well. For iced drinks like the cold brew, we like something savory alongside it: the garlic bread is a surprisingly good match.

Not sure where to start? Tell your barista what you usually order for lunch and they'll suggest a pairing on the spot.`,
    author: 'In-house Editorial',
    date: '2026-04-27',
    category: 'Guides',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    readTime: 3,
  },
  {
    id: 'bl-4',
    title: 'How We Source Our Tea Leaves',
    slug: 'how-we-source-our-tea-leaves',
    excerpt: 'A look at the small farms behind our loose-leaf tea program, from Assam to Uji.',
    content: `Our tea program works with three importers who maintain direct relationships with growers in Assam, Uji, and the Nilgiri hills. Rather than buying pre-blended tea, we purchase whole leaf and blend small batches in-house — which is part of why our masala tea tastes a little different from what you might find elsewhere.

Freshness matters more with tea than most people realize. Leaves lose aromatic oils within months of being opened, so we buy in small quantities and restock every few weeks rather than warehousing a year's supply at once.

Our green tea is steeped at a lower temperature than most cafes use, which keeps it from turning bitter — a small detail, but one our regulars notice.`,
    author: 'In-house Editorial',
    date: '2026-03-11',
    category: 'Sourcing',
    image: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&w=1200&q=80',
    readTime: 4,
  },
];

export const getPostBySlug = (slug) => blogPosts.find((post) => post.slug === slug);
