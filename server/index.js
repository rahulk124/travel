require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/travel-blog';

// Middleware
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/blogs', require('./routes/blogs'));
app.use('/api/queries', require('./routes/queries'));

// Health check
app.get('/api/health', (req, res) =>
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
);

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: err.message || 'Server Error' });
});

// Seed sample data
const seedData = async () => {
  const Blog = require('./models/Blog');
  const count = await Blog.countDocuments();
  if (count > 0) return;

  const sampleBlogs = [
    {
      title: 'Sunrise at Angkor Wat: A Journey Through Cambodian History',
      excerpt: 'Watching the sun rise over the ancient temples of Angkor Wat is one of those rare experiences that changes you forever.',
      content: `<p>The alarm went off at 4:30 AM, and for a moment I questioned every life decision that led me to this moment. But as we arrived at the temple complex in the pre-dawn darkness, surrounded by hundreds of fellow travelers and locals, the anticipation was electric.</p><p>Angkor Wat, built in the 12th century by King Suryavarman II, is the largest religious monument in the world. Stretching across 402 acres, this UNESCO World Heritage Site was originally constructed as a Hindu temple before being converted to Buddhism in the late 13th century.</p><p>As the sky shifted from deep purple to orange to gold, the temple's reflection shimmered in the rectangular moat. The silhouette of those five iconic towers against the blazing sky is an image I will carry forever.</p>`,
      coverImage: 'https://images.unsplash.com/photo-1604831182686-1c0b2aadb2e4?w=800',
      videoUrl: 'https://www.youtube.com/embed/7tMqVc0GIhg',
      photos: [
        { url: 'https://images.unsplash.com/photo-1538086226-5668de77cf48?w=600', caption: 'Dawn at the main entrance' },
        { url: 'https://images.unsplash.com/photo-1593106410288-caf65eca7c9c?w=600', caption: 'Ancient stone carvings' },
      ],
      location: { name: 'Siem Reap', country: 'Cambodia', lat: 13.4125, lng: 103.8670 },
      mapRoute: [
        { name: 'Angkor Wat', lat: 13.4125, lng: 103.8670, order: 1 },
        { name: 'Bayon Temple', lat: 13.4414, lng: 103.8596, order: 2 },
        { name: 'Ta Prohm', lat: 13.4350, lng: 103.8892, order: 3 },
        { name: 'Angkor Thom', lat: 13.4430, lng: 103.8594, order: 4 },
      ],
      tags: ['Asia', 'History', 'Culture', 'Temples'],
      author: 'Priya Sharma',
      readTime: 8,
      featured: true,
    },
    {
      title: 'Iceland\'s Ring Road: 10 Days Around the Edge of the World',
      excerpt: 'Driving Iceland\'s iconic Ring Road revealed waterfalls, glaciers, and Northern Lights that no camera could fully capture.',
      content: `<p>Iceland defies description. Every corner of this island nation offers something so dramatically different from what came before that you constantly question whether you're still on the same planet. We picked up our campervan in Reykjavik on a grey September morning, not knowing that over the next ten days, we'd witness some of the most spectacular natural phenomena on Earth.</p><p>The Ring Road (Route 1) circles the entire island at roughly 1,332 km, and while you could technically drive it non-stop in about 17 hours, doing so would mean missing everything worth seeing. We took it slow, stopping at every waterfall, every black sand beach, every geothermal pool that called to us.</p><p>Skógafoss waterfall was our first major stop. Standing at its base, completely drenched in mist, the roar drowning out every thought, it became immediately clear why Icelanders hold these natural monuments with such reverence.</p>`,
      coverImage: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?w=800',
      videoUrl: 'https://www.youtube.com/embed/9C8pQP1bS1A',
      photos: [
        { url: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600', caption: 'Northern Lights over the glacier' },
        { url: 'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=600', caption: 'Black sand beach at Reynisfjara' },
        { url: 'https://images.unsplash.com/photo-1504233529578-6d46baba6d34?w=600', caption: 'Skógafoss at sunrise' },
      ],
      location: { name: 'Reykjavik', country: 'Iceland', lat: 64.1355, lng: -21.8954 },
      mapRoute: [
        { name: 'Reykjavik', lat: 64.1355, lng: -21.8954, order: 1 },
        { name: 'Skógafoss', lat: 63.5320, lng: -19.5117, order: 2 },
        { name: 'Jökulsárlón Glacier Lagoon', lat: 64.0784, lng: -16.2306, order: 3 },
        { name: 'Mývatn Lake', lat: 65.5603, lng: -16.9921, order: 4 },
        { name: 'Akureyri', lat: 65.6885, lng: -18.0906, order: 5 },
      ],
      tags: ['Europe', 'Nature', 'Road Trip', 'Northern Lights'],
      author: 'Marcus Johansson',
      readTime: 12,
      featured: true,
    },
    {
      title: 'Lost in the Medina: Three Weeks in Morocco',
      excerpt: 'From the blue streets of Chefchaouen to the Sahara dunes at Merzouga, Morocco rewired my sense of beauty.',
      content: `<p>Morocco gets under your skin in ways you don't anticipate. I arrived in Marrakech expecting the chaos I'd read about in travel guides — the aggressive vendors, the labyrinthine medina, the sensory overwhelm. What I didn't expect was how quickly the chaos would start to feel like music.</p><p>The Djemaa el-Fna square is the beating heart of Marrakech. By day it's a marketplace; by sunset it transforms into something between a carnival and a theatre. Snake charmers, acrobats, henna artists, fortune tellers, and dozens of food stalls with vendors shouting their menus in four languages simultaneously.</p><p>But the Morocco that stayed with me longest was the quiet Morocco: the old man in Fez's medina who spent an hour explaining the history of his family's leather workshop; the Berber family in the Atlas Mountains who invited us for mint tea; the silence of the Sahara at 5 AM, waiting for sunrise over the dunes.</p>`,
      coverImage: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800',
      videoUrl: 'https://www.youtube.com/embed/pB0hPkXZ0jE',
      photos: [
        { url: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600', caption: 'Blue streets of Chefchaouen' },
        { url: 'https://images.unsplash.com/photo-1597212618440-806262de4f4b?w=600', caption: 'Sahara sunset at Merzouga' },
      ],
      location: { name: 'Marrakech', country: 'Morocco', lat: 31.6295, lng: -7.9811 },
      mapRoute: [
        { name: 'Marrakech', lat: 31.6295, lng: -7.9811, order: 1 },
        { name: 'Chefchaouen', lat: 35.1688, lng: -5.2636, order: 2 },
        { name: 'Fes', lat: 34.0181, lng: -5.0078, order: 3 },
        { name: 'Merzouga', lat: 31.0801, lng: -4.0100, order: 4 },
      ],
      tags: ['Africa', 'Culture', 'Desert', 'Food'],
      author: 'Aisha Benali',
      readTime: 10,
      featured: true,
    },
    {
      title: 'Tokyo on Foot: 7 Neighborhoods You Must Walk',
      excerpt: 'Tokyo rewards the curious walker. Skip the subway for a day and discover the city\'s quiet contradictions.',
      content: `<p>Tokyo is a city that works on multiple scales simultaneously. From above, it's an endless grey sprawl of 14 million people. From street level, it's a series of intimate villages, each with its own character, its own rhythms, its own rules. The best way to understand this is simply to walk.</p><p>Start in Yanaka, one of Tokyo's few surviving pre-war neighborhoods. The old shopping street — Yanaka Ginza — is charmingly anachronistic: small family-run shops selling pickles, tofu, and rice crackers. The cemetery behind it is a peaceful maze of old headstones under enormous cherry trees.</p><p>From there, make your way to Shimokitazawa, a neighborhood that feels like it belongs in Portland or Berlin rather than Tokyo. Second-hand vinyl shops, indie theatre, jazz bars, curry restaurants. This is where Tokyo's creative class lives and argues about art.</p>`,
      coverImage: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
      videoUrl: '',
      photos: [
        { url: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=600', caption: 'Yanaka Ginza shopping street' },
        { url: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=600', caption: 'Shibuya crossing at dusk' },
      ],
      location: { name: 'Tokyo', country: 'Japan', lat: 35.6762, lng: 139.6503 },
      mapRoute: [
        { name: 'Yanaka', lat: 35.7216, lng: 139.7665, order: 1 },
        { name: 'Shimokitazawa', lat: 35.6614, lng: 139.6679, order: 2 },
        { name: 'Asakusa', lat: 35.7148, lng: 139.7967, order: 3 },
        { name: 'Shibuya', lat: 35.6580, lng: 139.7016, order: 4 },
      ],
      tags: ['Asia', 'City', 'Japan', 'Walking'],
      author: 'Kenji Watanabe',
      readTime: 9,
      featured: false,
    },
    {
      title: 'Patagonia: The End of the Earth Has a Waiting List',
      excerpt: 'Torres del Paine may be the world\'s most beautiful national park. The weather will try to convince you otherwise.',
      content: `<p>The park rangers at Torres del Paine will tell you that Patagonia has four seasons — and sometimes all four in one afternoon. They are not exaggerating. On our five-day hike of the W Circuit, we experienced blazing sunshine, driving sleet, gale-force winds, and the kind of crystalline blue-sky days that make you understand why people dedicate their lives to outdoor photography.</p><p>Torres del Paine is named for its three distinctive granite towers that burst from the Patagonian steppe. Getting to the viewpoint at the base of the towers requires a 19 km hike each way, starting at 3 AM to catch sunrise. The final 45-minute scramble over boulders in the dark is not for the faint-hearted.</p>`,
      coverImage: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800',
      videoUrl: '',
      photos: [
        { url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600', caption: 'Torres del Paine at sunrise' },
      ],
      location: { name: 'Torres del Paine', country: 'Chile', lat: -50.9423, lng: -73.4068 },
      mapRoute: [
        { name: 'Puerto Natales', lat: -51.7316, lng: -72.4882, order: 1 },
        { name: 'Mirador Las Torres', lat: -50.9423, lng: -73.4068, order: 2 },
        { name: 'Valle del Francés', lat: -50.9895, lng: -73.3205, order: 3 },
        { name: 'Glacier Grey', lat: -51.0140, lng: -73.2195, order: 4 },
      ],
      tags: ['South America', 'Hiking', 'Nature', 'Adventure'],
      author: 'Carlos Reyes',
      readTime: 11,
      featured: false,
    },
    {
      title: 'The Italian Lakes: Slow Travel Between Como and Maggiore',
      excerpt: 'Northern Italy\'s lake district is best experienced without a plan. Let the ferries decide where you go next.',
      content: `<p>There's a particular kind of luxury that has nothing to do with money: the luxury of time. The Italian lakes are made for this kind of travel. Nowhere needs to be seen urgently. No museum closes at an inconvenient hour. The ferry will come eventually, and when it does, you might decide to disembark somewhere you hadn't planned.</p><p>Lake Como is the most famous, thanks largely to the celebrity villas and George Clooney associations, but it rewards those who venture beyond Bellagio and Varenna. The smaller villages — Menaggio, Tremezzo, Lenno — have a quieter beauty and a more authentic feel.</p><p>Lake Maggiore, an hour north, is less visited and more varied. The Borromean Islands float in the middle of the lake like something from a dream: Isola Bella with its baroque palace and terraced gardens; Isola Pescatori, still a working fishing village; Isola Madre, wild and overgrown with peacocks wandering among the ruins.</p>`,
      coverImage: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800',
      videoUrl: '',
      photos: [
        { url: 'https://images.unsplash.com/photo-1555993539-1732b0258235?w=600', caption: 'Bellagio harbor at dusk' },
        { url: 'https://images.unsplash.com/photo-1584985572432-ededa69f3b10?w=600', caption: 'Isola Bella gardens' },
      ],
      location: { name: 'Lake Como', country: 'Italy', lat: 45.9937, lng: 9.2572 },
      mapRoute: [
        { name: 'Como', lat: 45.8090, lng: 9.0852, order: 1 },
        { name: 'Bellagio', lat: 45.9868, lng: 9.2571, order: 2 },
        { name: 'Varenna', lat: 46.0096, lng: 9.2853, order: 3 },
        { name: 'Stresa (Lake Maggiore)', lat: 45.8833, lng: 8.5333, order: 4 },
      ],
      tags: ['Europe', 'Italy', 'Slow Travel', 'Lakes'],
      author: 'Sofia Marchetti',
      readTime: 7,
      featured: false,
    },
  ];

  await Blog.insertMany(sampleBlogs);
  console.log('✅ Sample blog data seeded');
};

// Connect to MongoDB
mongoose
  .connect(MONGODB_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB');
    await seedData();
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });
