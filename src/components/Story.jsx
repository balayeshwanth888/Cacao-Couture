function Story() {
  return (
    <section className="story" id="story">
      <div className="story-container">

        <div className="story-text">
          <h2>From Bean To Bar</h2>

          <p>
            Every chocolate begins with carefully selected cocoa beans sourced
            from sustainable farms across the globe. We partner directly with
            farmers to ensure quality, fairness, and environmental care.
          </p>

          <p>
            Our artisans then transform these beans into luxurious chocolate
            using time-honored techniques blended with modern precision.
            Every bite tells a story of passion, craftsmanship, and indulgence.
          </p>

          <div className="story-stats">
            <div>
              <h3>25+</h3>
              <span>Years Experience</span>
            </div>

            <div>
              <h3>50+</h3>
              <span>Global Farms</span>
            </div>

            <div>
              <h3>100%</h3>
              <span>Organic Cocoa</span>
            </div>
          </div>
        </div>

        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c"
            alt="Chocolate making"
          />
        </div>

      </div>
    </section>
  );
}

export default Story;