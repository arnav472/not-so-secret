import { useEffect, useState } from "react";
import "./App.css";


/* =========================================================
   COUNTDOWN
   ========================================================= */

function Countdown({ target, title, subtitle, countUp = false }) {

  const calculateTime = () => {
    const targetTime = new Date(target).getTime();

    const difference = countUp
      ? Date.now() - targetTime
      : targetTime - Date.now();

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      days: Math.floor(
        difference / (1000 * 60 * 60 * 24)
      ),

      hours: Math.floor(
        (difference / (1000 * 60 * 60)) % 24
      ),

      minutes: Math.floor(
        (difference / (1000 * 60)) % 60
      ),

      seconds: Math.floor(
        (difference / 1000) % 60
      ),
    };
  };


  const [time, setTime] = useState(calculateTime());


  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, [target, countUp]);


  const format = (number) =>
    String(number).padStart(2, "0");


  return (
    <div className="countdown-card">

      <div className="card-glow" />

      <p className="eyebrow">
        {subtitle}
      </p>

      <h3>
        {title}
      </h3>

      <div className="timer">

        <div className="time-unit">
          <strong>{format(time.days)}</strong>
          <span>days</span>
        </div>

        <div className="colon">:</div>

        <div className="time-unit">
          <strong>{format(time.hours)}</strong>
          <span>hours</span>
        </div>

        <div className="colon">:</div>

        <div className="time-unit">
          <strong>{format(time.minutes)}</strong>
          <span>mins</span>
        </div>

        <div className="colon">:</div>

        <div className="time-unit">
          <strong>{format(time.seconds)}</strong>
          <span>secs</span>
        </div>

      </div>

    </div>
  );
}



/* =========================================================
   SAKURA
   ========================================================= */

function Sakura() {

  const petals = Array.from({ length: 35 });

  return (
    <div className="sakura-container">

      {petals.map((_, index) => (
        <div
          key={index}
          className="petal"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${7 + Math.random() * 8}s`,
            animationDelay: `${Math.random() * 8}s`,
            transform: `scale(${0.5 + Math.random() * 0.8})`,
          }}
        />
      ))}

    </div>
  );
}



/* =========================================================
   TOUCH HEARTS
   ========================================================= */

function TouchHearts() {

  const [hearts, setHearts] = useState([]);


  useEffect(() => {

    const handlePointerDown = (event) => {

      if (
        event.target.closest("button") ||
        event.target.closest("input")
      ) {
        return;
      }


      const heart = {
        id: Date.now() + Math.random(),
        x: event.clientX,
        y: event.clientY,
        rotation: Math.random() * 30 - 15,
        size: 0.75 + Math.random() * 0.5,
      };


      setHearts((previous) => [
        ...previous,
        heart,
      ]);


      setTimeout(() => {

        setHearts((previous) =>
          previous.filter(
            (item) => item.id !== heart.id
          )
        );

      }, 1100);

    };


    window.addEventListener(
      "pointerdown",
      handlePointerDown
    );


    return () => {
      window.removeEventListener(
        "pointerdown",
        handlePointerDown
      );
    };

  }, []);


  return (
    <div className="touch-hearts">

      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="touch-heart"
          style={{
            left: heart.x,
            top: heart.y,
            "--rotation": `${heart.rotation}deg`,
            "--heart-scale": heart.size,
          }}
        >
          ♥
        </span>
      ))}

    </div>
  );
}



/* =========================================================
   TOP EASTER EGG
   ========================================================= */

function TopEasterEgg() {

  const [showEgg, setShowEgg] = useState(false);


  return (
    <section className="top-easter-section">

      <button
        className="big-heart"
        onClick={() => setShowEgg(true)}
        aria-label="Small easter egg"
      >
        ♡
      </button>


      {showEgg && (
        <div className="heart-easter-egg">

          <p>
            thanks for finding the small easter eggs,
            meri jaan ♡
          </p>

          <span>
            ms. art of noticing small things
          </span>

        </div>
      )}

    </section>
  );
}



/* =========================================================
   PHOTO CAROUSEL
   ========================================================= */

function PhotoCarousel() {

  const photos = [
    "/photo1.jpeg",
    "/photo2.jpeg",
    "/photo3.jpeg",
    "/photo4.jpeg",
    "/photo5.jpeg",
  ];


  const [current, setCurrent] = useState(0);


  const nextPhoto = () => {
    setCurrent(
      (current + 1) % photos.length
    );
  };


  const previousPhoto = () => {
    setCurrent(
      (current - 1 + photos.length) % photos.length
    );
  };


  const getPhotoIndex = (offset) => {
    return (
      (current + offset + photos.length) %
      photos.length
    );
  };


  return (
    <section className="memories-section">

      <div className="memories-header">

        <p className="eyebrow centered">
          A FEW OF MY FAVORITE THINGS
        </p>

        <h2>
          Little pieces
          <br />
          of us.
        </h2>

      </div>


      <div className="carousel">

        <button
          className="carousel-arrow left"
          onClick={previousPhoto}
          aria-label="Previous photo"
        >
          ‹
        </button>


        <div
          className="carousel-photo far-left"
          onClick={previousPhoto}
        >
          <img
            src={photos[getPhotoIndex(-2)]}
            alt="Memory"
          />
        </div>


        <div
          className="carousel-photo left-photo"
          onClick={previousPhoto}
        >
          <img
            src={photos[getPhotoIndex(-1)]}
            alt="Memory"
          />
        </div>


        <div className="carousel-photo center-photo">

          <img
            src={photos[current]}
            alt="Our memory"
          />

          <div className="photo-number">
            {current + 1} / {photos.length}
          </div>

        </div>


        <div
          className="carousel-photo right-photo"
          onClick={nextPhoto}
        >
          <img
            src={photos[getPhotoIndex(1)]}
            alt="Memory"
          />
        </div>


        <div
          className="carousel-photo far-right"
          onClick={nextPhoto}
        >
          <img
            src={photos[getPhotoIndex(2)]}
            alt="Memory"
          />
        </div>


        <button
          className="carousel-arrow right"
          onClick={nextPhoto}
          aria-label="Next photo"
        >
          ›
        </button>

      </div>


      <div className="carousel-dots">

        {photos.map((_, index) => (
          <button
            key={index}
            className={
              index === current
                ? "dot active"
                : "dot"
            }
            onClick={() => setCurrent(index)}
            aria-label={`Go to photo ${index + 1}`}
          />
        ))}

      </div>

    </section>
  );
}



/* =========================================================
   OPEN WHEN
   ========================================================= */

function OpenWhen() {

  const letters = [

    {
      title: "Open when you're missing me",

      symbol: "♡",

      message:
        "yes im available 24/7 for you my ma'am, aapka PA (yes still on that bedroom ke kone ek jagah dedo)",
    },


    {
      title: "Open when you're having a bad day",

      symbol: "☀",

      message:
        "my miss is the sunshine on the gloomiest of days, no way she's sad",
    },


    {
      title: "Open when you want to laugh",

      symbol: "☻",

      message:
        "MERE CHEHRE KI PHOTO DEKHLO (or after a haircut fr)",
    },


    {
      title:
        "Open when you want to know something I've never told you",

      symbol: "✦",

      message:
        "there's nothing you dont know atp, youre everything ik tbh.",
    },

  ];


  const [openLetter, setOpenLetter] =
    useState(null);


  return (
    <section className="open-when-section">

      <p className="eyebrow centered">
        FOR DIFFERENT VERSIONS OF YOU
      </p>


      <h2>
        Open when...
      </h2>


      <div className="letters-grid">

        {letters.map((letter, index) => (

          <button
            className="letter-card"
            key={index}
            onClick={() => setOpenLetter(letter)}
          >

            <div className="letter-symbol">
              {letter.symbol}
            </div>

            <span>
              {letter.title}
            </span>

            <small>
              open me
            </small>

          </button>

        ))}

      </div>


      {openLetter && (

        <div
          className="modal-overlay"
          onClick={() => setOpenLetter(null)}
        >

          <div
            className="letter-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <button
              className="modal-close"
              onClick={() => setOpenLetter(null)}
            >
              ×
            </button>


            <div className="modal-symbol">
              {openLetter.symbol}
            </div>


            <p className="eyebrow">
              JUST FOR YOU
            </p>


            <h3>
              {openLetter.title}
            </h3>


            <p>
              {openLetter.message}
            </p>


            <button
              className="soft-button"
              onClick={() => setOpenLetter(null)}
            >
              close ♡
            </button>

          </div>

        </div>

      )}

    </section>
  );
}



/* =========================================================
   TIME MACHINE
   ========================================================= */

function TimeMachine() {

  const startDate =
    new Date("2025-02-18T00:00:00");


  const today =
    new Date();


  const [slider, setSlider] =
    useState(100);


  const totalTime =
    today.getTime() -
    startDate.getTime();


  const selectedTime =
    startDate.getTime() +
    (totalTime * slider) / 100;


  const selectedDate =
    new Date(selectedTime);


  const formattedDate =
    selectedDate.toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );


  const daysTogether =
    Math.max(
      0,
      Math.floor(
        (selectedTime -
          startDate.getTime()) /
        (1000 * 60 * 60 * 24)
      )
    );


  const isSameDay = (dateA, dateB) => {

    return (
      dateA.getFullYear() === dateB.getFullYear() &&
      dateA.getMonth() === dateB.getMonth() &&
      dateA.getDate() === dateB.getDate()
    );

  };


  const milestones = [

    {
      date:
        new Date("2025-02-18T00:00:00"),

      message:
        "day 1",
    },


    {
      date:
        new Date("2025-08-18T00:00:00"),

      message:
        "6 months of us",
    },


    {
      date:
        new Date("2026-02-18T00:00:00"),

      message:
        "one whole year??",
    },

  ];


  let milestoneMessage =
    "yes we still going baby";


  for (const milestone of milestones) {

    if (
      isSameDay(
        selectedDate,
        milestone.date
      )
    ) {

      milestoneMessage =
        milestone.message;

      break;

    }

  }


  if (slider >= 99.95) {
    milestoneMessage =
      "yes we still going baby";
  }


  return (
    <section className="time-machine-section">

      <p className="eyebrow centered">
        A LITTLE TIME MACHINE
      </p>


      <h2>
        Look how far
        <br />
        we've come.
      </h2>


      <div className="time-machine-card">

        <div className="machine-date">

          <span>
            {formattedDate}
          </span>

          <strong>
            {daysTogether} days
          </strong>

        </div>


        <input
          className="time-slider"
          type="range"
          min="0"
          max="100"
          value={slider}
          onChange={(event) =>
            setSlider(
              Number(event.target.value)
            )
          }
        />


        <div className="slider-labels">

          <span>
            18 February 2025
          </span>

          <span>
            today
          </span>

        </div>


        <div className="still-going">

          <span>
            ♡
          </span>

          <p>
            {milestoneMessage}
          </p>

          <span>
            ♡
          </span>

        </div>


        <p className="machine-note">

          Every point between these two dates
          is another little piece of us.

        </p>

      </div>

    </section>
  );
}



/* =========================================================
   COUNTDOWN SECTION
   ========================================================= */

function CountdownSection() {

  return (
    <section className="countdowns-section">

      <p className="eyebrow centered">
        COUNTING DOWN
      </p>


      <h2>
        Two little
        <br />
        timers.
      </h2>


      <div className="countdown-grid">

        <Countdown
          target="2025-02-18T00:00:00"
          title="Time we've been together"
          subtitle="and counting"
          countUp={true}
        />


        <Countdown
          target="2026-12-15T00:00:00"
          title="Until I see you again"
          subtitle="until the next hello"
        />

      </div>

    </section>
  );
}



/* =========================================================
   PERSONAL MESSAGE
   ========================================================= */

function MessageSection() {

  return (
    <section className="message-section">

      <div className="message-line" />


      <p className="tiny-label">
        01 / 01
      </p>


      <h2>

        what started with playful
        <br />

        friendly banters, turned out
        <br />

        to be the best days of my life.

      </h2>


      <p className="message-text">

        forever grateful for having you
        <br />

        in my life, meri shatakshi

      </p>


    </section>
  );
}



/* =========================================================
   SECRET
   ========================================================= */

function Secret() {

  const [password, setPassword] =
    useState("");


  const [unlocked, setUnlocked] =
    useState(false);


  const [wrong, setWrong] =
    useState(false);


  const checkPassword = () => {

    if (password === "1602") {

      setUnlocked(true);
      setWrong(false);

    } else {

      setWrong(true);

    }

  };


  return (
    <section className="secret-section">

      <div className="secret-box">

        <div className="secret-icon">
          ✦
        </div>


        <p className="eyebrow centered">
          NOT-SO-SECRET
        </p>


        <h2>
          There's one
          <br />
          more thing.
        </h2>


        {!unlocked ? (

          <>

            <p className="secret-caption">
              yk bbg what i would keep as password
            </p>


            <div className="password-area">

              <input
                type="password"
                inputMode="numeric"
                maxLength="4"
                placeholder="••••"
                value={password}
                onChange={(event) => {

                  setPassword(
                    event.target.value
                  );

                  setWrong(false);

                }}
                onKeyDown={(event) => {

                  if (event.key === "Enter") {
                    checkPassword();
                  }

                }}
              />


              <button
                className="soft-button"
                onClick={checkPassword}
              >
                unlock ♡
              </button>

            </div>


            {wrong && (

              <p className="wrong-password">
                hmm. you know this one. try again.
              </p>

            )}

          </>

        ) : (

          <div className="secret-reveal">

            <p className="eyebrow">
              YOU FOUND IT
            </p>


            <div className="secret-heart">
              ♥
            </div>


            <p>
              not even the slightest of proofs ki
              how well we know each other,
              am i some special bhagwan ka bacha
              to get to be so close aapse ma'am ♥
            </p>

          </div>

        )}

      </div>

    </section>
  );
}



/* =========================================================
   FINAL CURTAIN REVEAL
   ========================================================= */

function FinalReveal() {

  const [revealed, setRevealed] =
    useState(false);


  return (
    <section className="final-section">

      <p className="eyebrow">
        BEFORE YOU GO
      </p>


      <h2>
        One last thing.
      </h2>


      {!revealed && (

        <button
          className="final-button"
          onClick={() => setRevealed(true)}
        >
          okay fine, click me ♡
        </button>

      )}


      <div
        className={
          revealed
            ? "curtains revealed"
            : "curtains"
        }
      >

        <div className="curtain curtain-left" />

        <div className="curtain curtain-right" />

      </div>


      {revealed && (

        <div className="final-message">

          <p className="final-small">
            AND THEN THERE WAS US
          </p>


          <div className="final-heart">
            ♥
          </div>


          <h3>
            I LOVE YOU
          </h3>


          <p>
            Here's to more memories,
            <br />
            more stupid conversations,
            <br />
            more places, more laughs,
            <br />
            more everything.
          </p>


          <strong>
            to more of us.
          </strong>

        </div>

      )}

    </section>
  );
}



/* =========================================================
   MAIN APP
   ========================================================= */

function App() {

  const [musicPlaying, setMusicPlaying] =
    useState(false);


  const toggleMusic = () => {

    const audio =
      document.getElementById("bg-music");


    if (!audio) return;


    if (musicPlaying) {

      audio.pause();

      setMusicPlaying(false);

    } else {

      audio
        .play()
        .then(() => {
          setMusicPlaying(true);
        })
        .catch(() => {

          alert(
            "Add your song as public/song.mp3 first ♡"
          );

        });

    }

  };


  return (

    <main>

      <Sakura />

      <TouchHearts />


      {/* =================================================
          MUSIC
          ================================================= */}

      <audio
        id="bg-music"
        loop
      >

        <source
          src="/song.mp3"
          type="audio/mpeg"
        />

      </audio>


      {/* =================================================
          NAVIGATION
          ================================================= */}

      <nav className="navbar">

        <div className="logo">
          not-so-secret ♡
        </div>


        <button
          className="music-button"
          onClick={toggleMusic}
        >

          {musicPlaying
            ? "Ⅱ  pause"
            : "♫  our song"}

        </button>

      </nav>



      {/* =================================================
          HERO
          ================================================= */}

      <section className="hero">

        <p className="eyebrow">
          a little something for you
        </p>


        <h1>
          us
          <span>♡</span>
        </h1>


        <p className="hero-text">

          One and a half years of memories,
          <br />

          conversations, chaos and somehow,
          <br />

          still choosing each other.

        </p>


        <div className="scroll-indicator">

          <span>
            scroll slowly
          </span>

          <div>
            ↓
          </div>

        </div>

      </section>



      {/* =================================================
          TOP EASTER EGG
          ================================================= */}

      <TopEasterEgg />



      {/* =================================================
          MEMORIES
          ================================================= */}

      <PhotoCarousel />



      {/* =================================================
          OPEN WHEN
          ================================================= */}

      <OpenWhen />



      {/* =================================================
          TIME MACHINE
          ================================================= */}

      <TimeMachine />



      {/* =================================================
          COUNTDOWNS
          ================================================= */}

      <CountdownSection />



      {/* =================================================
          PERSONAL MESSAGE
          ================================================= */}

      <MessageSection />



      {/* =================================================
          SECRET
          ================================================= */}

      <Secret />



      {/* =================================================
          FINAL CURTAIN
          ================================================= */}

      <FinalReveal />


      {/* =================================================
          FOOTER
          ================================================= */}

      <footer>
        made for one person only.
      </footer>

    </main>
  );
}


export default App;