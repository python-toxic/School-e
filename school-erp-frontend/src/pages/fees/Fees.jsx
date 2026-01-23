import { useUser } from "../../context/UserContext";
import ParentFeePaymentPage from "./ParentFeePage";


export default function Fees() {
  const { user } = useUser();
  
  switch(user.role){
    case "PARENT":
      return<ParentFeePaymentPage/>
  }
}
