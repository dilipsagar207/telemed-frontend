import React from "react";
import { Button } from "@chakra-ui/react";

const AppointmentActions = ({ status, onAccept, onReject, onAddRecord }) => {
  return (
    <div className="flex flex-wrap gap-2 justify-end">
      {status === "PENDING" && (
        <>
          <Button
            size="xs"
            colorScheme="green"
            variant="solid"
            onClick={onAccept}
          >
            Accept
          </Button>
          <Button
            size="xs"
            colorScheme="red"
            variant="solid"
            onClick={onReject}
          >
            Reject
          </Button>
        </>
      )}
      {status === "ACCEPTED" && (
        <Button
          size="xs"
          colorScheme="blue"
          variant="solid"
          onClick={onAddRecord}
        >
          Add Medical Record
        </Button>
      )}
    </div>
  );
};

export default AppointmentActions;
