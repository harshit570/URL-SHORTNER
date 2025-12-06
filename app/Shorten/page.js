"use client";
import React, { useState } from "react";
import LINK from "next/link";

const Shorten = () => {
  const [url, setUrl] = useState("");
  const [shortUrl, setshortUrl] = useState("");
  const [Generated, setGenerated] = useState("");
  const handleChange = (e) => {};
  const generate = () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      url: url,
      shortUrl: shortUrl,
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };

    fetch("/api/generate", requestOptions)
      .then((response) => response.json())
      .then((result) => {
        setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shortUrl}`);
        setUrl("");
        setshortUrl("");
        alert(result.message);
        console.log(result);
      })
      .catch((error) => console.error(error));
  };
  return (
    <div className="mx-auto max-w-lg bg-purple-300 my-16 p-8 rounded-lg flex flex-col gap-4">
      <h1 className="font-bold text-lg text-center">
        Generate your short URLs
      </h1>
      <div className="flex flex-col gap-4">
        <input
          value={url}
          className="p-4 focus:outline-purple-500 bg-white"
          type="text"
          placeholder="Enter your URL here"
          onChange={(e) => {
            setUrl(e.target.value);
          }}
        />
        <input
          value={shortUrl}
          className="p-4 focus:outline-purple-500 bg-white"
          type="text"
          placeholder="Enter your preferred short URL"
          onChange={(e) => {
            setshortUrl(e.target.value);
          }}
        />
        <button
          onClick={generate}
          className="bg-purple-500 text-white px-4 py-2 rounded shadow-lg"
        >
          Generate
        </button>
        {Generated && <code>
      <span>YOUR LINK : </span>
      <LINK target="_blank" href={Generated}>{Generated}</LINK>
      </code>}
      </div>
    </div>
  );
};
export default Shorten;
