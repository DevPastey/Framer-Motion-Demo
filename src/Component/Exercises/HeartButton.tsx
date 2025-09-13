
import { animate } from "motion";
import { motion, motionValue,  } from "motion/react";
import { useRef } from "react";


const messages = [
  "Will you be my date?🥺",
  "I already told my mom about you... don’t make me a liar 😅",
  "Okay fine, but who else will laugh at my terrible jokes?",
  "I even saved a spot for you on the playlist 🥹",
  "Look, I’m emotionally invested now. Help me out.",
  "Every ‘No’ brings me closer to trying harder 💘",
  "I brought snacks. Does that change anything?",
  "Even my heart’s buffering, waiting for your Yes…",
  "At this point, I might just write you a poem.",
  "You know you wanna. Just say yes already 😏",
  "Okay, I give up... unless you want me to try again?",
  "WAIT — one more time. Will you be my date?",
  "You’re smiling already, aren’t you? 😊",
  "My heart skips a beat every time you hover over 'No' 😳",
  "This button is only running because it knows you're bluffing 💞",
  "I’ve rehearsed saying 'I love you'… just in case 🥰",
  "If you say no, I’ll just try harder — because you're worth it ❤️",
  "You’re my favorite 'what if' turned into a 'please be mine' 💘",
  "It’s not just a button… it's a test of destiny 💫",
  "You make rejection look adorable, but I’m still not giving up 😅",
  "I even dreamt about this moment. Please don’t break my pixel heart 💻💔",
  "Every 'No' just confirms you care enough to tease me 😆",
  "Cupid called. Said he's waiting on your answer 🏹",
  "I’m not just asking you… my future self is begging too 💍",
  "I paused the universe for this. You can unpause it with a 'Yes' 🌌",
  "Even this code has feelings. And it’s in love with you 💗",
  "No pressure. Just my happiness depends on it 💞",
  "🎉 YOU SAID YES! Best decision of your life. 💍💃"
];


const HeartButton = () => {

  const x = motionValue(0);
  const y = motionValue(0);

  const msgIndexRef = useRef(0); // ⚡️ used for logic only
  const textRef = useRef<HTMLParagraphElement>(null);
  //const maxIndex = messages.length;

  const chaseHandler = () => {
    if (msgIndexRef.current < messages.length - 2) {
      const padding = 150; // safe padding to avoid button going offscreen
      const maxX = window.innerWidth - padding;
      const maxY = window.innerHeight - padding;

      const randomX = Math.floor(Math.random() * maxX) - maxX / 2;
      const randomY = Math.floor(Math.random() * maxY) - maxY / 2;

      animate(x, randomX, { duration: 0.5, ease: "easeInOut" });
      animate(y, randomY, { duration: 0.5, ease: "easeInOut" });


      msgIndexRef.current += 1; 

      setTimeout(() => {
        if (textRef.current) {
          textRef.current.textContent = messages[msgIndexRef.current];
        }
      }, 100);

    }
    

  };

  const yesBtnHandler = () => {

    msgIndexRef.current = messages.length; 

    setTimeout(() => {
        if (textRef.current) {
          textRef.current.textContent = "🎉 YOU SAID YES! Best decision of your life. 💍💃" ;
        }
      }, 100);
  }

  return (
    <div className="relative flex flex-col items-center justify-center ">

      <p ref={textRef} className="my-3">{messages[msgIndexRef.current]}</p>
      <div className="-ml-20 "
      style={{
        perspective: 1000,
      }}>
        
        <button onClick={yesBtnHandler}
         className="bg-green-500 w-[55px] h-[26px] mr-3 shadow-lg border-none rounded text-white font-bold">Yes</button>

        <motion.button 

          style={{
            x,
            y,
            position: "absolute",
            transformStyle: "preserve-3d", // allows 3D transforms to work
          }}
          onMouseEnter={chaseHandler}
          disabled={msgIndexRef.current === messages.length}
          
        className="bg-red-500 w-[55px] h-[26px]  mr-3 shadow-lg border-none rounded text-white font-bold">No
        </motion.button>
      </div>
    </div>
  )
}

export default HeartButton