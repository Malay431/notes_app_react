import React from "react";
import { useNotes } from "../context/notes-context";
import { findNotesInArchive } from "../utils/findNotesInArchive";
import { findNotesInImportant } from "../utils/findNotesInImportant";
import { findNotesInDelete } from "../utils/findNotesinDelete";

const NotesCard = ({ id, title, text, isPinned }) => {
  const { notesDispatch, archive, important, bin } = useNotes();

  const isNotesInArchive = findNotesInArchive(archive, id);
  const isNotesInImportant = findNotesInImportant(important, id);
  const isNotesInBin = findNotesInDelete(bin, id);

  const onPinClick = (id) => {
    console.log(id, isPinned);
    !isPinned
      ? notesDispatch({
          type: "PIN",
          payload: { id },
        })
      : notesDispatch({
          type: "UNPIN",
          payload: { id },
        });
  };

  const onArchiveClick = (id) => {
    !isNotesInArchive
      ? notesDispatch({
          type: "ARCHIVE",
          payload: { id },
        })
      : notesDispatch({
          type: "UNARCHIVE",
          payload: { id },
        });
  };

  const onAddImportant = (id) => {
    !isNotesInImportant
      ? notesDispatch({
          type: "IMPORTANT",
          payload: { id },
        })
      : notesDispatch({
          type: "NOTES_IN_IMPORTANT",
          payload: { id },
        });
  };

  const onAddBin = (id) => {
    !isNotesInBin
      ? notesDispatch({
          type: "BIN",
          payload: { id },
        })
      : notesDispatch({
          type: "NOTES_RECOVER",
          payload: { id },
        });
  };

  const onDeleteBin = (id)=>{
    notesDispatch({
      type:'DELETE_FROM_BIN',
      payload:{id}
    })
  }

  return (
    <div key={id} className="border border-gray-500 p-2 rounded-lg w-[300px]">
      <div className="flex justify-between border-b-2">
        <p>{title}</p>
        {!isNotesInArchive && !isNotesInBin ? (
          <button
            onClick={() => onPinClick(id)}
            className="cursor-pointer hover:text-blue-400"
          >
            <span
              className={`material-symbols-outlined ${
                isPinned && "text-red-500"
              }`}
            >
              push_pin
            </span>
          </button>
        ) : (
          <></>
        )}
      </div>
      <div className="flex flex-col o">
        <p>{text}</p>

        <div className="ml-auto">
          {!isNotesInBin ? (
            <button
              onClick={() => onArchiveClick(id)}
              className="cursor-pointer hover:text-blue-500"
            >
              <span
                className={
                  isNotesInArchive
                    ? "material-symbols-outlined  text-red-500"
                    : "material-symbols-outlined"
                }
              >
                archive
              </span>
            </button>
          ) : (
            <></>
          )}

          {!isNotesInBin ? (
            <button
              onClick={() => onAddImportant(id)}
              className="cursor-pointer hover:text-blue-500"
            >
              <span className="material-symbols-outlined">label_important</span>
            </button>
          ) : (
            <></>
          )}

          {
            !isNotesInBin ? <button
            onClick={() => onAddBin(id)}
            className="cursor-pointer hover:text-blue-500"
          >
            <span className="material-symbols-outlined">delete</span>
          </button> : <button
              onClick={() => onAddBin(id)}
              className="cursor-pointer hover:text-blue-500"
            >
              <span className="material-symbols-outlined">
                settings_backup_restore
              </span>
            </button>
          }

          {!isNotesInArchive && !isNotesInImportant && isNotesInBin ? (
            <button
              onClick={() => onDeleteBin(id)}
              className="cursor-pointer hover:text-blue-500"
            >
              <span className="material-symbols-outlined">
                delete_forever
              </span>
            </button>
          ) : (
            <></>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotesCard;
