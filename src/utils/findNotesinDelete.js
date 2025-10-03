export const findNotesInDelete = (bin,id)=>{
    return bin.some((note)=>note.id === id)
}