import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import ContactSection from '../components/ContactSection';
import ClientLetters from '../components/home/ClientLetters';
import '../components/home/home.css';
import { buildBaseSchemas, buildBreadcrumbSchema, buildWebPageSchema } from '../seo/schemas';

// Only real client words belong here: word for word excerpts from letters on file (src/data/clientLetters.js).
// Do not add invented reviews, star ratings or AggregateRating schema.
const ReviewsPage = () => (
    <div style={{ backgroundColor: 'var(--off-white)', minHeight: '100vh' }}>
        <SEO
            title="Client Letters | Master Commercial Clean"
            description="What West Texas clients wrote about Master Commercial Clean in their letters of recommendation."
            path="/reviews"
            schemas={[
                ...buildBaseSchemas(),
                buildWebPageSchema({ path: '/reviews', title: 'Client Letters', description: 'Excerpts from client letters of recommendation.' }),
                buildBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Client letters', path: '/reviews' }]),
            ]}
        />

        <section style={{ padding: '10rem 0 4rem', backgroundColor: 'var(--navy)', color: 'var(--white)' }}>
            <div className="container" data-motion-group data-motion-intro style={{ maxWidth: '900px' }}>
                <p data-motion="rise" style={{ fontFamily: 'var(--font-sans)', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--orange)', marginBottom: '1rem', fontWeight: 600, fontSize: '0.85rem' }}>Client letters</p>
                <h1 data-motion="rise" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', lineHeight: 1.05 }}>
                    What clients <span style={{ fontStyle: 'italic', color: 'var(--orange)' }}>wrote</span>
                </h1>
            </div>
        </section>

        <div className="container" style={{ paddingTop: '2rem' }}>
            <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Client letters', path: '/reviews' }]} />
        </div>

        <ClientLetters full />

        <ContactSection heading="Let's talk about your building." subheading="Tell us about your space and we will work through the scope with you. Call (325) 273-2203 or request a free quote." />
    </div>
);

export default ReviewsPage;
