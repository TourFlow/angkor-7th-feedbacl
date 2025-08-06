"use client";

import React, { useEffect, useState } from "react";

export default function ThankYouPage() {
  return (
    <main>
      <div className="flex flex-col justify-center gap-4 p-4">
        <h1 className="text-2xl font-bold text-center">Thank You</h1>
        <div className="text-center">
          Thank you for sharing your feedback! Your input helps us improve and
          serve you better.
        </div>
      </div>
    </main>
  );
}
