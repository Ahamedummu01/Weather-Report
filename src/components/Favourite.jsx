import { useContext } from "react";
import { StudentContext } from "./StudentContext";

function Favourite(){
    const { favourites, removeFavourite } = useContext(StudentContext)

    return (
        <div className="favr__st">
            <h2 className="no-favr">Favourite Students</h2>
            {favourites.length === 0 ? <p className="no-favr">No favourite students added yet.</p> : ""}
            {
                favourites.map((student) => {
                    return (
                        <div key={student.id} className="studentlist">
                            <div className="st-name-rollno">
                                <h2 className="studentlist-name">{student.name}</h2>
                                <h2 className="studentlist-rollno">Roll No: {student.rollNo}</h2>
                            </div>
                            <button className="remove" onClick={() => removeFavourite(student.id)}>Remove</button>
                        </div>
                    )
                })
            }
        </div>
    )
}
export default Favourite;