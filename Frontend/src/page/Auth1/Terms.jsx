import { DotIcon } from "lucide-react"


const addCondition = (Condition) =>{
    return (
        <div className="flex items-start space-x-2">
            <div>
                <DotIcon className="size-auto" />
            </div>
            <p>{Condition}</p>
      </div>
      
    );
}
const Terms = () => {
    
  return (
    <div className="border p-4 space-y-3">
    {addCondition("Users must adhere to all applicable laws and regulations.")}
    {addCondition("Users are responsible for safeguarding their wallet credentials.")}
    {addCondition("Cryptocurrency values are highly volatile; investments are at your own risk.")}
    {addCondition("User data will be collected and handled per the privacy policy.")}
    {addCondition("The platform does not guarantee profits or uninterrupted service.")}
    {addCondition("Personal data will be handled per the privacy policy.")}
    {addCondition("Misuse or illegal activities on the platform are prohibited.")}
  </div>
  
        
    
  )
}

export default Terms