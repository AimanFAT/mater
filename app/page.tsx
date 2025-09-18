"use client";

import { useState } from "react";

export default function Page() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [education, setEducation] = useState("");
  const [experience, setExperience] = useState("");

  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 800, margin: "0 auto", padding: 20 }}>
      <h1 style={{ fontSize: 28, textAlign: "center", marginBottom: 20 }}>Simple Resume Builder</h1>

      {/* Form */}
      <div style={{ display: "grid", gap: 12, marginBottom: 30 }}>
        <input
          style={inputStyle}
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          style={inputStyle}
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <textarea
          style={textareaStyle}
          placeholder="Education (e.g. BS Computer Science, XYZ University)"
          value={education}
          onChange={(e) => setEducation(e.target.value)}
        />
        <textarea
          style={textareaStyle}
          placeholder="Experience (e.g. Software Engineer at ABC Corp)"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
        />
      </div>

      {/* Preview */}
      <div style={{ border: "1px solid #ddd", borderRadius: 8, padding: 16 }}>
        <h2 style={{ marginBottom: 8 }}>📄 Resume Preview</h2>
        <p><strong>Name:</strong> {name || "Your Name"}</p>
        <p><strong>Email:</strong> {email || "your@email.com"}</p>
        <p><strong>Education:</strong> {education || "Add your education"}</p>
        <p><strong>Experience:</strong> {experience || "Add your experience"}</p>
      </div>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  padding: "10px",
  borderRadius: 6,
  border: "1px solid #ccc",
};

const textareaStyle: React.CSSProperties = {
  ...inputStyle,
  minHeight: 80,
};
