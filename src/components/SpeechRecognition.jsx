"use client";
import styles from "./SpeechRecognition.module.css";
import { useState, useRef, useEffect } from "react";

export default function SpeechRecognition() {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");

  const ref = useRef(null);
  // CREAMOS LA INSTANCIA UNA SOLA VEZ

  useEffect(() => {
    if (typeof window === "undefined") return;

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.error("Este navegador no soporta SpeechRecognition");
      return;
    }

    // recognition set up
    ref.current = new SpeechRecognition();
    ref.current.continuous = true;
    ref.current.interimResults = true;
    ref.current.lang = "es-ES";
    ref.current.onresult = (event) => {
      const last = event.results.length - 1; //event.results contiene los resultados reconocidos
      const result = event.results[last];
      if (result.isFinal) {
        const text = event.results[last][0].transcript;
        setTranscript((prev) => prev + " " + text); //concatenamos lo que se dice
      }
    };
  }, []);

  const handleClick = () => {
    if (!listening) {
      ref.current.start();
    } else {
      ref.current.stop();
    }
    setListening(!listening); //para el toggle
  };

  return (
    <div className={styles.container}>
      <button onClick={handleClick} className={styles.button}>
        {listening ? "Stop listening" : "Start listening"}
      </button>
      <p className={styles.text}>{transcript || "Empieza a hablar..."}</p>
    </div>
  );
}
