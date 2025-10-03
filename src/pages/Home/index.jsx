import NotesCard from "../../components/NotesCard";
import { useNotes } from "../../context/notes-context";

const Home = () => {
  const { title, text, notes, notesDispatch, important,bin } = useNotes();

  const onTitleChange = (e) => {
    notesDispatch({
      type: "TITLE",
      payload: e.target.value,
    });
  };

  const onTextChange = (e) => {
    notesDispatch({
      type: "TEXT",
      payload: e.target.value,
    });
  };

  const AddNotes = () => {
    notesDispatch({
      type: "ADD_NOTES",
    });
    notesDispatch({
      type: "CLEAR",
    });
  };

  const pinnedNotes =
    notes.length > 0 && notes.filter((note) => note.isPinned === true);
  const otherNotes =
    notes.length > 0 && notes.filter((note) => note.isPinned === false);
  return (
    <div>
      <main className="flex gap-3 ">
        <div className="flex flex-col w-screen">
          {/* Note Input Section */}
            <div className="flex flex-col w-[450px] relative mt-5 self-center">
              <input
                value={title}
                onChange={onTitleChange}
                className="border border-gray-500 p-2 text-lg font-medium rounded-t-xl focus:outline-none"
                placeholder="Enter Title"
              />
              <textarea
                value={text}
                onChange={onTextChange}
                className="border p-2 border-gray-500 text-lg font-medium rounded-b-xl focus:outline-none h-[150px] resize-none"
                placeholder="Enter Note"
              />
              <button
                disabled={title.length === 0}
                className={
                  title.length === 0
                    ? "hidden"
                    : "absolute bottom-0 right-0 bg-red-400 rounded-full w-7 h-7 text-2xl m-2 cursor-pointer hover:bg-red-700"
                }
                onClick={AddNotes}
              >
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>

          {/* Pinned Notes Section */}
          <div className="mt-14 ml-5">
            {pinnedNotes.length > 0 && (
              <h3 className="text-xl font-medium">Pinned Notes</h3>
            )}
            <div className="mt-5 flex flex-wrap gap-4">
              {pinnedNotes?.length > 0 &&
                pinnedNotes.map(({ title, text, id, isPinned }) => (
                  <NotesCard
                    key={id}
                    id={id}
                    title={title}
                    text={text}
                    isPinned={isPinned}
                  />
                ))}
            </div>
            <h3 className="text-xl font-medium">Your Notes</h3>
            <div className="mt-5 flex flex-wrap gap-4">
              {otherNotes?.length > 0
                ? otherNotes.map(({ title, text, id, isPinned }) => (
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
      </main>
    </div>
  );
};

export default Home;
