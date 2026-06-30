import { useContext } from "react";
import { StudentContext } from "./StudentContext";

function StudentList(){
    const { students, favourites, addFavourite } = useContext(StudentContext)

    return (
        <div>
            <h2 className="allstudent">All Students</h2>
            {
                students.map((student) => {
                    const alreadyAdded = favourites.find((item) => item.id === student.id)
                    return (
                        <div key={student.id} className="studentlist">
                            <div class="st-name-rollno">
                                <p className="studentlist-name">{student.name}</p>
                                <p className="studentlist-rollno">Roll No: {student.rollNo}</p>
                            </div>
                            <div className="button_section">
                            {alreadyAdded ? 
                                <button className="btn__added" disabled>Added</button>
                                :
                                <button className="btn__favr" onClick={() => addFavourite(student)}>Add to Favourite</button>
                            }
                            </div>
                        </div>
                    )
                })
            }
        </div>
    )
}
export default StudentList;