import { toast } from "react-toastify";


    const showToastMessage = ( {value, msg}) => {
        
        if(value === 'success'){
            toast.success(msg);
        }
        if(value === 'error'){
            
            toast.error(msg);
        }
        if(value === 'warning'){
            
            toast.warning(msg);
        }
        if(value === 'info'){
            toast.info(msg);
        }
 }

export default showToastMessage;