import React from 'react'
import { useNotes } from '../../context/notes-context'
import NotesCard from '../../components/NotesCard';

const Important = () => {

  const {important} = useNotes();
  return (
    <div>
        <h3 className="text-xl font-medium">Your Notes</h3>
            <div className="mt-5 flex flex-wrap gap-4">
              {important?.length > 0
                ? important.map(({ title, text, id, isPinned }) => (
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
  )
}

export default Important
