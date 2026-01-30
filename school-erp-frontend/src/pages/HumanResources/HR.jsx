import {useUser} from "../../context/UserContext.jsx";
import AdminHR from "./AdminHR.jsx";

export default function HR(){
    const{user}=useUser();

    switch(user.role){

        case "ADMIN":
            return<AdminHR/>

    }
}