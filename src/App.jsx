import { useState } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Carousel from "react-bootstrap/Carousel";

function App() {
  // ✅ Video Play State
  const [playVideo, setPlayVideo] = useState(false);

  // ✅ NO Button movement starts after first hover
  const [gameStarted, setGameStarted] = useState(false);

  // ✅ Store NO button position
  const [noPos, setNoPos] = useState({
    top: "75%",
    left: "55%",
  });

  // ✅ Function to move NO button randomly
  const moveNoButton = () => {
    // ✅ Start game on first hover
    setGameStarted(true);

    // Card size (fixed from your style)
    const cardWidth = 480;
    const cardHeight = 320;

    // Button size approx
    const buttonWidth = 90;
    const buttonHeight = 45;

    // ✅ Margin 3%
    const marginX = cardWidth * 0.03;
    const marginY = cardHeight * 0.03;

    // ✅ Generate random safe coordinates
    let randomLeft =
      Math.random() * (cardWidth - buttonWidth - 2 * marginX) + marginX;

    let randomTop =
      Math.random() * (cardHeight - buttonHeight - 2 * marginY) + marginY;

    // ✅ Prevent NO button from going near YES button (YES is on left side)
    if (randomLeft < cardWidth / 2) {
      randomLeft += cardWidth / 3;
    }

    setNoPos({
      top: `${randomTop}px`,
      left: `${randomLeft}px`,
    });
  };

  return (
    <>
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Card
          style={{
            height: "20rem",
            width: "30rem",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* ✅ If YES clicked → show video */}
          {playVideo ? (
            <video width="100%" height="100%" autoPlay controls>
              <source src="preeti\videos\vid.mp4" type="video/mp4" />
              Your browser does not support video.
            </video>
          ) : (
            <>
              {/* ✅ Carousel Background */}
              <Carousel
                interval={3000}
                controls={false}
                indicators={false}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  zIndex: 0,
                }}
              >
                {["1", "2", "3", "5", "7", "8"].map((img, index) => (
                  <Carousel.Item key={index}>
                    <img
                      src={`preeti\images${img}.jpg`}
                      alt="slide"
                      style={{
                        width: "100%",
                        height: "20rem",
                        objectFit: "cover",
                      }}
                    />
                  </Carousel.Item>
                ))}
              </Carousel>

              {/* ✅ Card Content Overlay */}
              <Card.Body
                style={{
                  position: "relative",
                  zIndex: 2,
                  textAlign: "center",
                  color: "white",
                  background: "rgba(0,0,0,0.4)",
                  height: "100%",
                }}
              >
                <Card.Title
                  className="pt-3 d-flex justify-content-center align-items-center"
                  style={{
                    color: "red",
                    fontWeight: 1000,
                    fontSize: 35,
                  }}
                >
                  Will You Marry MEE..??
                </Card.Title>

                {/* ✅ Buttons Area */}
                {!gameStarted ? (
                  /* ✅ Initially both buttons appear normally */
                  <div className="pt-5 d-flex justify-content-center align-items-center">
                    <Button
                      variant="success"
                      onClick={() => setPlayVideo(true)}
                    >
                      YES
                    </Button>

                    <span className="p-3"></span>

                    {/* ✅ First hover triggers game */}
                    <Button
                      variant="danger"
                      onMouseEnter={moveNoButton}
                    >
                      NO
                    </Button>
                  </div>
                ) : (
                  /* ✅ After game starts */
                  <>
                    {/* ✅ YES fixed at bottom-left */}
                    <Button
                      variant="success"
                      onClick={() => setPlayVideo(true)}
                      style={{
                        position: "absolute",
                        bottom: "20px",
                        left: "30%",
                      }}
                    >
                      YES
                    </Button>

                    {/* ✅ NO moving randomly */}
                    <Button
                      variant="danger"
                      onMouseEnter={moveNoButton}
                      style={{
                        position: "absolute",
                        top: noPos.top,
                        left: noPos.left,
                      }}
                    >
                      NO
                    </Button>
                  </>
                )}
              </Card.Body>
            </>
          )}
        </Card>
      </div>
    </>
  );
}

export default App;
