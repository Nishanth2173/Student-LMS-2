import React from "react";
import ExampleBox from "./ExampleBox"; // make sure ExampleBox exists

// Map JSON types to CSS list-style-type
const getListStyleType = (type) => {
  switch (type?.toLowerCase()) {
    case "numbers":
    case "decimal":
      return "decimal";        // Numbered list
    case "roman":
      return "upper-roman";    // Roman numerals
    case "alphabet":
      return "lower-alpha";    // a, b, c
    default:
      return "disc";           // Bullet points as default
  }
};

const Heading = ({ text, notes = [], examples = null }) => {
  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold mb-3">{text}</h3>

      {notes.map((note, idx) => {
        if (!note) return null;

        //  Handle dynamic list
        if (note.type && note.list) {
          const listStyle = getListStyleType(note.type);
          return (
            <ol key={idx} className="ml-5 mb-4" style={{ listStyleType: listStyle }}>
              {note.list.map((item, i) => (
                <li key={i} className="mb-1">{item}</li>
              ))}
            </ol>
          );
        }

        //  Paragraph
        if (note.type === "paragraph") {
          return (
            <p key={idx} className="mb-2">{note.content}</p>
          );
        }

        // Subsection with optional list type
        if (note.type === "subsection") {
          const listStyle = getListStyleType(note.listType); // new optional field
          return (
            <div key={idx} className="mb-4">
              <h3 className="text-lg font-semibold mb-2">{note.subhead}</h3>
              <ol // use <ol> instead of <ul> for numbering
                className="ml-5 mb-2"
                style={{ listStyleType: listStyle }}
              >
                {note.points.map((point, i) => (
                  <li key={i} className="mb-2">
                    {point.tagName ? <strong>{point.tagName}</strong> : null}
                    {point.tagName ? ": " : null}
                    {point.description}
                  </li>
                ))}
              </ol>
            </div>
          );
        }

        //  Example inside notes (note.examples)
        if (note.examples) {
          return (
            <div key={idx} className="mb-4">
              <ExampleBox
                title={note.examples.title}
                code={note.examples.code}
                language={note.examples.Language?.toLowerCase() || "text"}
              />
            </div>
          );
        }

        return null;
      })}

      {/*  Render concept-level example if it exists */}
      {examples && (
        <div className="mb-4">
          <ExampleBox
            title={examples.title}
            code={examples.code}
            language={examples.Language?.toLowerCase() || "text"}
          />
        </div>
      )}
    </div>
  );
};

export default Heading;
