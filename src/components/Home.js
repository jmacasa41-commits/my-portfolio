// src/components/Home.js

const Home = () => {
  return (
    <section id="home" className="hero-section container"> 
        <div className="hero-content">
            <p className="greeting">Hi There, I'm</p>
            <h1 className="name-title">James Marco R. Macasa.</h1>
            <p className="tagline">Computer Science</p>
            
            <a href="#about" className="cta-button">About Me</a>
            
            
            
        </div>

        <div className="avatar-container">
            
            <img src="https://lh3.googleusercontent.com/a/ACg8ocI4WTXsZEhjN-xw-Hg3gmjcbrAJ7I79cxcReaKkJjw6Nr4egaSp=s288-c-no" alt="Your Avatar" /> 
        </div>
    </section>
  );
};

export default Home;