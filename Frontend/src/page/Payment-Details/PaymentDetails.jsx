import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
// import PaymentDetailsForm from "./PaymentDetailsForm";
import { useDispatch, useSelector } from "react-redux";
import {
  deletePaymentDetails,
  getPaymentDetails,
} from "@/redux/Withdrawal/Action";
import DrawerDialogDemo from "./NewForm";

const PaymentDetails = () => {
  const dispatch = useDispatch();
  const { withdrawal } = useSelector((store) => store);
  const { details } = withdrawal.paymentDetails;

  useEffect(() => {
    dispatch(getPaymentDetails({ jwt: localStorage.getItem("jwt") }));
  }, []);

  const handleDelete = () => {
    console.log("here");
    dispatch(
      deletePaymentDetails({ jwt: localStorage.getItem("jwt"), details })
    );
  };

  return (
    <div className="px-20">
      <h1 className="text-3xl font-bold py-10">Payment Details</h1>

      {details ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex justify-between items-center">
              <div className="flex-1 text-center">
                <p>{details?.bankName}</p>
              </div>
              <div>
                {/* <Button onClick={handleDelete} className="ml-auto">
                  DELETE
                </Button> */}
                <Dialog>
                  <DialogTrigger>
                    <Button variant="destructive">DELETE</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className=" text-center text-red-400">
                        Are you sure you want to delete payment details?
                      </DialogTitle>
                      <DialogDescription className=" w-full">
                        This action cannot be undone. This will permanently
                        delete your payment information.
                      </DialogDescription>
                    </DialogHeader>
                    <Button onClick={handleDelete}>Yes, Delete</Button>
                  </DialogContent>
                </Dialog>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center mb-2">
              <p className="w-25 font-medium">A/c No: </p>
              <p className="text-gray-400">
                :{" "}
                {"*"
                  .repeat(details?.accountNumber.length - 4)
                  .concat(
                    details?.accountNumber.substring(
                      details.accountNumber.length - 4,
                      details?.accountNumber.length
                    )
                  )}
              </p>
            </div>
            <div className="flex items-center mb-2">
              <p className="w-25 font-medium">A/c Holder </p>
              <p className="text-gray-400">: {details?.accountHolderName}</p>
            </div>
            <div className="flex items-center">
              <p className="w-25 font-medium">IFSC</p>
              <p className="text-gray-400">: {details?.ifsc}</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <DrawerDialogDemo />
      )}
    </div>
  );
};

export default PaymentDetails;
