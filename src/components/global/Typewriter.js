
"use client";

import { useState, useEffect } from "react";

export default function Typewriter() {

    const words = [
        "Weddings",
        "Small Family Gatherings",
        "Corporate Events",
        "College & University Events"
    ];

    const [wordIndex, setWordIndex] = useState(0);
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {

        const currentWord = words[wordIndex];

        const timeout = setTimeout(() => {

            if (!isDeleting) {

                // Type the next character
                setText(currentWord.substring(0, text.length + 1));

                // Start deleting when the word is complete
                if (text === currentWord) {
                    setTimeout(() => setIsDeleting(true), 2000);
                }

            } else {

                // Delete the last character
                setText(currentWord.substring(0, text.length - 1));

                // Move to the next word
                if (text === "") {
                    setIsDeleting(false);
                    setWordIndex((prev) => (prev + 1) % words.length);
                }

            }

        }, isDeleting ? 50 : 100);

        return () => clearTimeout(timeout);

    }, [text, isDeleting, wordIndex]);

    return (
        <span>
            {text}
            <span className="typing-cursor">|</span>
        </span>
    );
}
