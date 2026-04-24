import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Blog from '../models/Blog.js';
import path from 'path';
import { fileURLToPath } from 'url';

// Helper to fix the pathing issue
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Fixed path: This moves up one level from 'seeds' to 'backend' to find the .env
dotenv.config({ path: path.resolve(__dirname, '../.env') }); 

const posts = [
  {
    title: '10 Habits of People with Perfectly Organized Contacts',
    excerpt: "The most connected people you know don't have better memories—they have better systems. Here are the habits that keep their contacts spotless.",
    content: `<p>A messy contact list is a silent productivity killer. Every time you search for someone and can't find them, or find three duplicates with no idea which is current, you're losing more than time—you're losing connection.</p><h2>1. They name contacts consistently</h2><p>Always First Last. Never just "Mike" or "Work Guy." A consistent format makes search reliable.</p><h2>2. They add context immediately</h2><p>Right after meeting someone, they add where they met and why the contact matters in the notes field. Memory fades fast.</p><h2>3. They use groups religiously</h2><p>Personal, Work, Family, Friends—keeping contacts grouped means filtering to what you need takes seconds, not minutes.</p><h2>4. They audit quarterly</h2><p>Delete numbers you haven't used in two years. Merge duplicates. Update job titles. Four times a year, fifteen minutes each.</p><h2>5. They favorite ruthlessly</h2><p>Only your most-reached people get a star. If your favorites list has 200 people, it's not useful anymore.</p>`,
    category: 'tips',
    tags: ['organization', 'productivity', 'habits'],
    coverColor: '#FA8112',
    readTime: 5,
    author: { name: 'Contacto Team', initials: 'CT' }
  },
  {
    title: 'Why Your Phone Contacts Are Slowing You Down',
    excerpt: "Thousands of contacts, no real system, and a search bar you use like a prayer. There's a better way to manage your professional network.",
    content: `<p>The average professional has over 800 contacts saved across devices, sync services, and platforms. Most of them are useless. Here's why and how to fix it.</p><h2>The accumulation problem</h2><p>We add contacts reflexively. A one-time Uber driver. A vendor from 2019. An old colleague whose number changed twice. These sit in your list like digital clutter, making every search harder.</p><h2>The search problem</h2><p>When your list is bloated, search becomes a guessing game. Was it "Dr. Smith" or "Smith, Dr." or "Family Doctor"? Without standards, your own memory fails you.</p><h2>The solution: intentional contact management</h2><p>Treat your contact list like a curated collection, not a dumping ground. Add with purpose. Delete without guilt. Organize with consistency. Tools like Contacto make this not just possible, but enjoyable.</p>`,
    category: 'productivity',
    tags: ['contacts', 'organization', 'digital-life'],
    coverColor: '#001F3D',
    readTime: 4,
    author: { name: 'Contacto Team', initials: 'CT' }
  },
  {
    title: 'The Art of the Perfect Contact Note',
    excerpt: 'A phone number is the minimum. A note is what separates a name in a list from a real connection you can actually use.',
    content: `<p>When you save a contact, you save a relationship. And a relationship without context is just a number.</p><h2>What makes a great contact note?</h2><p>The best notes answer three questions: Who is this person? How do we know each other? Why might I need them? Write it for your future self who has completely forgotten this meeting.</p><h2>Examples of great notes</h2><p>"Met at fintech summit, March 2024. Head of partnerships at Stripe. Interested in collaborating on our payments integration." That's gold.</p><h2>When to write it</h2><p>Within 24 hours of meeting. Never later. The details you think you'll remember, you won't.</p>`,
    category: 'guides',
    tags: ['notes', 'networking', 'relationships'],
    coverColor: '#4ECDC4',
    readTime: 3,
    author: { name: 'Contacto Team', initials: 'CT' }
  },
  {
    title: 'How to Build a Network That Actually Works For You',
    excerpt: "Networking isn't about collecting business cards. It's about building a web of genuine relationships—and managing them thoughtfully.",
    content: `<p>Real networking is not transactional. It's relational. And like any relationship, it requires attention and care over time.</p><h2>The follow-up is everything</h2><p>Meeting someone is easy. Following up is where most people fail. A well-timed message two days after meeting someone has 10x the impact of a LinkedIn request six months later.</p><h2>Your contact list is a relationship database</h2><p>Think of it that way. Each entry isn't just a name—it's a relationship with a history, context, and potential. Managing it well means your network is always ready to activate.</p>`,
    category: 'guides',
    tags: ['networking', 'relationships', 'career'],
    coverColor: '#5F27CD',
    readTime: 6,
    author: { name: 'Contacto Team', initials: 'CT' }
  },
  {
    title: 'Introducing Contacto: A New Way to Stay Connected',
    excerpt: "We built Contacto because we were tired of contact management that felt like work. Here's our story and what we're building.",
    content: `<p>We built Contacto for a simple reason: the tools we had to manage our contacts felt like they were designed by engineers for engineers—functional, joyless, and hard to love.</p><h2>What we wanted</h2><p>We wanted something that felt as personal as a handwritten address book but as powerful as a modern database. Something you'd actually enjoy opening. Something that respects your privacy and puts you in control.</p><h2>What we built</h2><p>Contacto gives everyone their own private, beautifully organized contact list. You can color-code your people, group them, star your favorites, and keep rich notes that make every interaction more meaningful.</p><h2>What's next</h2><p>We're just getting started. More organization features, better search, smart reminders, and more are on the way. Welcome to Contacto.</p>`,
    category: 'updates',
    tags: ['launch', 'product', 'announcement'],
    coverColor: '#FFCE99',
    readTime: 3,
    author: { name: 'Contacto Team', initials: 'CT' }
  },
  {
    title: 'Birthday Reminders and Why They Matter More Than You Think',
    excerpt: "Remembering someone's birthday out of the blue is one of the most powerful relationship gestures you can make. Here's how to never miss one.",
    content: `<p>Remembering a birthday you weren't expected to remember is magic. It says: you matter enough for me to think about you on a random Tuesday in March.</p><h2>The psychology of being remembered</h2><p>Humans are wired to feel significant when others notice them. A birthday message that arrives unexpectedly—from someone who just "remembered"—creates a disproportionately strong positive impression.</p><h2>Building the habit</h2><p>The trick is not willpower—it's systems. Save birthdays when you save contacts. Set up reminders. Check your list at the start of each month. Small habits, massive relationship dividends.</p>`,
    category: 'tips',
    tags: ['birthdays', 'relationships', 'habits'],
    coverColor: '#FF6B6B',
    readTime: 4,
    author: { name: 'Contacto Team', initials: 'CT' }
  }
];

async function seed() {
  try {
    if (!process.env.MONGODB_URI) {
        throw new Error("MONGODB_URI is not defined. Check your .env path logic.");
    }
    
    await mongoose.connect(process.env.MONGODB_URI);
    await Blog.deleteMany({});
    const created = await Blog.create(posts);
    console.log(`✅ Seeded ${created.length} blog posts`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
}

seed();