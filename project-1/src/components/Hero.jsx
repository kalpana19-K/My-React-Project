const HeroSection = () => {

    return (
    <main className="hero container">

    
    <div className="hero-content">
      <h1>PUSH YOUR FEAT BEYOND THE FEAR</h1>
      <p>YOUR FEET DESERVE THE BEST AND 
        WE'RE HERE TO HELP YOU WITH
        OUR SHOES.YOUR FEET DESERVE 
        THE BEST AND WE'RE HERE TO 
        HELP YOU WITH OUR SHOES.....
    </p>
    <div className= "hero btn">
        <button>SHOP NOW</button>
           <button className="secondary-btn">CATEGORY</button>
          </div>

          <div className = "Shoping">
            <p>Also Available On</p> 

            <div className = "Brand Icons"> 
                <img src = "/image/amazon.png" width = "50" height = "auto" alt = "amazon-logo" /> 
                <img src = "/image/myntra.png" width = "50" height = "auto" alt = "myntra-logo" /> 


            </div>


          </div>


    </div>

    <div className="hero-image">
        <img src = "/image/hero-image.png"  alt = "hero-image" /> 

    </div>

        </main>
    );
};

export default HeroSection;