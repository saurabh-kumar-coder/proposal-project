import { useState, useRef } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Carousel from "react-bootstrap/Carousel";
import Confetti from "react-confetti";

function App2() {
  const [playVideo, setPlayVideo] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  const [noPos, setNoPos] = useState({
    top: "75%",
    left: "55%",
  });

  // ✅ Music Reference
  const musicRef = useRef(null);

  // ✅ Move NO Button Randomly
  const moveNoButton = () => {
    setGameStarted(true);

    const cardWidth = 480;
    const cardHeight = 320;

    const buttonWidth = 90;
    const buttonHeight = 45;

    const marginX = cardWidth * 0.03;
    const marginY = cardHeight * 0.03;

    let randomLeft =
      Math.random() * (cardWidth - buttonWidth - 2 * marginX) + marginX;

    let randomTop =
      Math.random() * (cardHeight - buttonHeight - 2 * marginY) + marginY;

    if (randomLeft < cardWidth / 2) {
      randomLeft += cardWidth / 3;
    }

    setNoPos({
      top: `${randomTop}px`,
      left: `${randomLeft}px`,
    });
  };

  // ✅ YES Click Handler
  const handleYes = () => {
    setPlayVideo(true);

    // ✅ Play Romantic Music
    if (musicRef.current) {
      musicRef.current.play();
    }
  };

  return (
    <>
      {/* ✅ Confetti Celebration */}
      {playVideo && <Confetti />}

      {/* ✅ Background Music */}
      <audio ref={musicRef} loop>
        <source src="/music/love.mp3" type="audio/mp3" />
      </audio>

      <div className="d-flex justify-content-center align-items-center vh-100">
        <Card
          style={{
            height: "20rem",
            width: "30rem",
            position: "relative",
            overflow: "hidden",
            borderRadius: "20px",
          }}
        >
          {/* ✅ Fullscreen Video Popup */}
          {playVideo ? (
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "100%",
              }}
            >
              {/* ✅ Cute Message Inside Card */}
              <h2
                style={{
                  position: "absolute",
                  top: "10px",
                  width: "100%",
                  textAlign: "center",
                  color: "Yellow",
                  fontWeight: "bold",
                  zIndex: 5,
                }}
              >
                I knew it ❤️✨
              </h2>

              {/* ✅ Video Inside Card */}
              <video width="100%" height="100%" autoPlay controls>
                <source src="/videos/vid.mp4" type="video/mp4" />
              </video>
            </div>
          ) : (
            <>
              {/* ✅ Carousel Background */}
              <Carousel
                interval={2500}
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
                      src={`/images/${img}.jpg`}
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

              {/* ✅ Overlay Content */}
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
                  style={{
                    color: "pink",
                    fontWeight: 900,
                    fontSize: "2.5rem",
                    marginTop: "20px",
                  }}
                >
                  Will You Marry Me? 💍
                </Card.Title>

                {/* ✅ Buttons */}
                {!gameStarted ? (
                  <div className="pt-5 d-flex justify-content-center align-items-center">
                    <Button variant="success" onClick={handleYes}>
                      YES 💖
                    </Button>

                    <span className="p-3"></span>

                    <Button variant="danger" onMouseEnter={moveNoButton}>
                      NO 😝
                    </Button>
                  </div>
                ) : (
                  <>
                    {/* ✅ YES Fixed */}
                    <Button
                      variant="success"
                      onClick={handleYes}
                      style={{
                        position: "absolute",
                        bottom: "20px",
                        left: "30%",
                      }}
                    >
                      YES 💖
                    </Button>

                    {/* ✅ NO Smooth Moving */}
                    <Button
                      variant="danger"
                      onMouseEnter={moveNoButton}
                      style={{
                        position: "absolute",
                        top: noPos.top,
                        left: noPos.left,
                        transition: "all 0.3s ease-in-out",
                      }}
                    >
                      NO 😝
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

export default App2;
