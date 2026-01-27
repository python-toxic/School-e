import { useUser } from "../../context/UserContext";
import ParentFeePaymentPage from "./ParentFeePage";
import AdminFeePage from "./AdminFeePage";


export default function Fees() {
  const { user } = useUser();
  
  switch(user.role){
    case "PARENT":
      return<ParentFeePaymentPage/>;

    case "ADMIN":
      return  <AdminFeePage/>
  }
}
