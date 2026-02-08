"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import * as React from "react";
import { startTransition, useState } from "react";
import { useRouter } from "next/navigation";
import AlertDialogue from "@/components/common/AlertDialogue";
import CustomeAlertDialogFunction from "@/components/custom/CustomAlertDialogFunction";
import { tokenAccountWithdraw } from "@/src/graphql/mutations/token-account-withdraw";
import CustomeAlertDialogContent from "../custom/CustomAlertDialogContent";
import { withdrawFunds } from "@/actions/withdraw-funds";

interface FinanceDetailsProps {
  balance: number | null;
  accountNumber: string | undefined;
  accountType: string | undefined;
  bankName: string | undefined;
  branchCode: string | undefined;
  client_token: string;
}

export default function FinanceDetails(props: FinanceDetailsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(
    "The funds have been withdrawn successfully",
  );
  const [description, setDescription] = useState(
    "The funds should reflect in you account in 3-5 working days.",
  );

  const handleClickRed = async () => {
    setOpen(true);
    setLoading(false);
  };

  const handleSubmit = () => {
    setOpen(true);
    setLoading(true);
    startTransition(() => {
      withdrawFunds(props.client_token, props.balance).then((data) => {
        if (data.error) {
          setTitle("Error withdrawing funds");
          setDescription(
            "There was an error withdrawing your funds. Please try again later.",
          );
          setLoading(false);
          console.error("Error withdrawing funds:");
        } else {
          setLoading(false);
        }
      });
    });
  };

  const cancel = () => {
    setOpen(false);
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="flex flex-col w-full max-w-5xl">
        <div className="flex flex-col sm:flex-row p-6 md:p-8 rounded-lg bg-white shadow-md border border-gray-200 gap-6 justify-between">
          <div className="flex items-center gap-4 flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              R{props.balance ?? 0}
            </h2>
            <p className="text-sm text-gray-600 -mt-2">Available Balance</p>
            {props.balance != 0 && (
              <Button
                className="bg-green-600 hover:bg-green-700 w-full sm:w-auto font-semibold"
                onClick={handleSubmit}
              >
                Withdraw Funds
              </Button>
            )}
          </div>
          <div className="flex items-center gap-4 flex-col justify-center">
            <div className="bg-gray-50 rounded-lg p-6 w-full border border-gray-200 shadow-sm">
              {props.accountNumber &&
              props.bankName &&
              props.accountType &&
              props.branchCode ? (
                <div className="space-y-3">
                  <div>
                    <span className="font-semibold text-gray-700">
                      Account Number:
                    </span>
                    <p className="text-gray-900">{props.accountNumber}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">
                      Account Type:
                    </span>
                    <p className="text-gray-900">{props.accountType}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">
                      Bank Name:
                    </span>
                    <p className="text-gray-900">{props.bankName}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">
                      Branch Code:
                    </span>
                    <p className="text-gray-900">{props.branchCode}</p>
                  </div>
                </div>
              ) : (
                <div className="text-gray-600">
                  <p className="font-medium">No account details on file</p>
                  <div className="mt-3 text-sm text-red-600 bg-red-50 p-3 rounded-md border border-red-200">
                    You must add your bank account details before you can
                    withdraw funds.
                  </div>
                </div>
              )}
            </div>
            <Button
              asChild
              className="bg-green-600 hover:bg-green-700 w-full sm:w-auto font-semibold"
            >
              <Link href={`/tutoring/finances/update-bank-details`}>
                Update Account Details
              </Link>
            </Button>
          </div>
        </div>
      </div>
      <AlertDialogue open={open} loading={loading}>
        <CustomeAlertDialogContent title={title} description={description} />
      </AlertDialogue>
    </div>
  );
}
