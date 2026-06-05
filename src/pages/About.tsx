import { useState } from 'react';

const About = () => {
    const [count, setCount] = useState(0);
    
    return (
        <div>
            <h1>About</h1>
            <p>{count}</p>
            <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded mr-2" onClick={() => setCount(count - 1 )}>Decrement 1</button>
            <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded mr-2" onClick={() => setCount(count + 1)}>Increment 1</button>
        </div>
    );
};

export default About;