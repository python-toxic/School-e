import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card.jsx";
import { Button } from "../../components/ui/button.jsx";
import { Input } from "../../components/ui/input.jsx";
import { Checkbox } from "../../components/ui/checkbox.jsx";

export default function ParentFeePaymentPage() {
  const [amount, setAmount] = useState(0);
  const [accepted, setAccepted] = useState(false);

  const totalPayable = 58500;
  const paidAmount = 58500;
  const pendingAmount = totalPayable - paidAmount;

  return (
    <div className="space-y-6 p-4">
      {/* Academic Year */}
      <div>
        <CardContent className="pt-6">
          <label className="text-sm font-medium">Academic Year</label>
          <select
            className="mt-2 border rounded-md p-2"
            style={{ width: "300px" }}
          >
            <option>2025-26</option>
            <option>2024-25</option>
            <option>2023-24</option>
            <option>2022-23</option>
          </select>
        </CardContent>
      </div>

      {/* Fee Details */}
      <Card>
        <CardHeader>
          <CardTitle>Fee Details</CardTitle>
        </CardHeader>

        <CardContent>
          {/* 🔥 FIXED LAYOUT */}
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Left: Fee Table */}
            <table
              className="text-sm border"
              style={{ width: "400px" }}
            >
              <thead className="bg-orange-300">
                <tr>
                  <th className="p-2 text-left">Sr No</th>
                  <th className="p-2 text-left">Fee Type</th>
                  <th className="p-2 text-right">Allocated Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="p-2">1</td>
                  <td className="p-2">Tuition Fees</td>
                  <td className="p-2 text-right">45,000.00</td>
                </tr>
                <tr className="border-t bg-orange-100">
                  <td className="p-2">2</td>
                  <td className="p-2">Development Fees</td>
                  <td className="p-2 text-right">13,500.00</td>
                </tr>
              </tbody>
            </table>

            {/* Right: Summary Boxes */}
            <div
              className="space-y-2 text-sm"
              style={{ width: "400px",marginLeft:"80px",paddingBottom:"50px"}}
            >
              <Summary label="Total Payable Amount" value={totalPayable} />
              <Summary label="Paid Amount" value={paidAmount} />
              <Summary label="Pending Amount" value={pendingAmount} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Gateway */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Gateway</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-blue-600 font-medium">
            Online (NEFT / IMPS / RTGS / UPI)
          </p>

          <div className="mt-4 bg-sky-500 text-white p-4 rounded-md text-sm">
            <p className="font-semibold">Please Note!</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>This is the easiest and fastest mode of payment.</li>
              <li>You will receive your receipt immediately.</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Make Payment */}
      <Card>
        <CardHeader>
          <CardTitle>Make Payment</CardTitle>
        </CardHeader>

        <CardContent className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Input
              type="number"
              placeholder="Enter Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <Button
              disabled={!accepted || amount <= 0}
              style={{
                border: "1px solid skyblue",
                borderRadius: "5px",
                width: "80px",
              }}
              onClick={() => alert(`Paid ${amount} successfully`)}
            >
              Pay
            </Button>
          </div>

          <div className="text-sm space-y-2">
            <div className="flex items-start gap-2">
              <Checkbox
                checked={accepted}
                onCheckedChange={setAccepted}
              />
              <p>
                Yes, I have read and accept the terms & conditions for online
                payment.
              </p>
            </div>

            <ul className="list-disc ml-5 mt-2 space-y-1 text-muted-foreground">
              <li>Processing fee may apply.</li>
              <li>Wait 2 hours before retrying failed payments.</li>
              <li>Contact school if amount is deducted but status fails.</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm border">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2">Transaction ID</th>
                <th className="p-2">Receipt Date</th>
                <th className="p-2">Amount</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t text-center">
                <td className="p-2">226329</td>
                <td className="p-2">30-06-2025</td>
                <td className="p-2">58,500.00</td>
                <td className="p-2 text-green-600 font-medium">
                  Success
                </td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}


function Summary({ label, value }) {
  return (
    <div className=" hookup flex justify-between bg-orange-300 p-2 rounded text-sm">
      <span className="font-medium">{label}</span>
      <span>{value.toLocaleString("en-IN")}.00</span>
    </div>
  );
}
