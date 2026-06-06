import Hero from '../components/Hero'
import Stats from '../components/Stats'
import RecentEntries from '../components/RecentEntries'

const Home = () => {
    return (
        <div>
            <Hero />
            <Stats />
            <RecentEntries />
        </div>
    );
};

export default Home;