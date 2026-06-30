import { createContext, useState } from "react";

const StudentContext = createContext();

function StudentProvider(props){
    const students = [
        { id: 1, name: "Ahamed Ummu", rollNo: "201" },
        { id: 2, name: "Abrar Nimatullah", rollNo: "202" },
        { id: 3, name: "Saad Farhan", rollNo: "203" },
        { id: 4, name: "Faiz Sufyan", rollNo: "204" },
        { id: 5, name: "Afzaa Anum", rollNo: "205" },
        { id: 6, name: "Kaif Ehya", rollNo: "206" },
        { id: 7, name: "Bowsiya Habeeb", rollNo: "207" },
        { id: 8, name: "Afiya Farzana", rollNo: "208" }
    ]

    const [favourites, setFavourites] = useState([])

    function addFavourite(student){
        const alreadyExists = favourites.find((item) => item.id === student.id)
        if(!alreadyExists){
            setFavourites([...favourites, student])
        }
    }

    function removeFavourite(id){
        const newFavourites = favourites.filter((item) => item.id !== id)
        setFavourites(newFavourites)
    }

    return (
        <StudentContext.Provider value={{ students, favourites, addFavourite, removeFavourite }}>
            {props.children}
        </StudentContext.Provider>
    )
}

export { StudentContext };
export default StudentProvider;