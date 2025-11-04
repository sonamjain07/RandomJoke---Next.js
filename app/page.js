"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function JokesPage() {
  const [joke, setJoke] = useState({ setup: "", punchline: "" });
  const [ShowJoke, setShowJoke] = useState(false);

  const fetchJoke = async () => {
    try {
      const res = await axios.get(
        "https://official-joke-api.appspot.com/random_joke"
      );
      setJoke(res.data);
      console.log(res.data);
    } catch (error) {
      console.error("Error fetching joke:", error);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="text-center mt-5 ">
      <h1 className="text-bold text-2xl">{joke.setup}</h1>
      {ShowJoke ? (
        <button
          className="mt-8 rounded-2xl bg-gray-50 px-8 py-3 text-black"
          onClick={() => setShowJoke(false)}
        >
          Show
        </button>
      ) : (
        <div>
          <p className="mt-5">{joke.punchline}</p>

          <button
            className="mt-8 rounded-2xl bg-gray-50 px-8 py-3 text-black"
            onClick={() => setShowJoke(true)}
          >
            Hide
          </button>
          <button
            className="mt-8 rounded-2xl bg-gray-50 px-8 py-3 text-black ml-10"
            onClick={() => fetchJoke()}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
