import React from 'react';

const Test = () => {
    const handleClick = () => {
        document.body.style.overflow = 'hidden';
    };

    return <button onClick={handleClick}>Test</button>;
};

export default Test;
