import React from "react";
import { useNotes } from "../../context/notes-context";
import NotesCard from "../../components/NotesCard";

const Archive = () => {
  const { archive } = useNotes();
  return (
    <div>
          <div>
            <h3 className="text-xl font-medium">Your Notes</h3>
            <div className="mt-5 flex flex-wrap gap-4">
              {archive?.length > 0
                ? archive.map(({ title, text, id, isPinned }) => (
                    <NotesCard
                      key={id}
                      id={id}
                      title={title}
                      text={text}
                      isPinned={isPinned}
                    />
                  ))
                : "No Notes Found"}
            </div>
          </div>
    </div>
  );
};

export default Archive;
