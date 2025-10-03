import { v4 as uuid } from "uuid";
export const notesReducer = (state, { type, payload }) => {
  switch (type) {
    case "TITLE":
      return {
        ...state,
        title: payload,
      };
    case "TEXT":
      return {
        ...state,
        text: payload,
      };
    case "ADD_NOTES":
      return {
        ...state,
        notes: [
          ...state.notes,
          { title: state.title, text: state.text, id: uuid(), isPinned: false },
        ],
      };
    case "CLEAR":
      return {
        ...state,
        title: "",
        text: "",
      };
    case "PIN":
      return {
        ...state,
        notes: state.notes.map((note) =>
          note.id === payload.id ? { ...note, isPinned: !note.isPinned } : note
        ),
      };
    case "UNPIN":
      return {
        ...state,
        notes: state.notes.map((note) =>
          note.id === payload.id ? { ...note, isPinned: !note.isPinned } : note
        ),
      };
    case "ARCHIVE":
      return {
        ...state,
        archive: [
          ...state.archive,
          state.notes.find(({ id }) => id === payload.id) || state.important.find(({id})=> id === payload.id)
        ],
        notes: [...state.notes.filter(({ id }) => id !== payload.id)],
        important : [...state.important.filter(({id})=> id!== payload.id)]
      };
    case "UNARCHIVE":
      return {
        ...state,
        notes: [
          ...state.notes,
          state.archive.find(({ id }) => id === payload.id),
        ],
        archive: [...state.archive.filter(({ id }) => id !== payload.id)],
      };
    case "IMPORTANT":
      return {
        ...state,
        important: [
          ...state.important,
          state.notes.find(({ id }) => id === payload.id) || state.archive.find(({id})=>id===payload.id),
        ],
        notes: [...state.notes.filter(({ id }) => id !== payload.id)],
        archive:[...state.archive.filter(({id})=>id!==payload.id)]
      };
    case "NOTES_IN_IMPORTANT":
      return {
        ...state,
        notes: [
          ...state.notes,
          state.important.find(({ id }) => id === payload.id),
        ],
        important: [...state.important.filter(({ id }) => id !== payload.id)],
      }
    case "BIN":
        return{
            ...state,
            bin:[...state.bin, state.notes.find(({id})=>id===payload.id)],
            notes:[...state.notes.filter(({id})=>id!==payload.id)],
        }
    case "DELETE_FROM_BIN":
        return{
            ...state,
            bin:[...state.bin.filter(({id})=>id!==payload.id)]
        }
    case "NOTES_RECOVER":
        return{
            ...state,
            notes:[...state.notes, state.bin.find(({id})=>id===payload.id)],
            bin:[...state.bin.filter(({id})=>id!==payload.id)]
        }
    default:
      return state;
  }
};
