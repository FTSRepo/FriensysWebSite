import { CheckCircle2 } from "lucide-react";

const statuses = [
  ["Sent", "10:02"],
  ["Delivered", "10:02"],
  ["Read", "10:05"],
];

/** Sample message with its delivery status; the product's signature visual. */
export function MessageCard() {
  return (
    <div className="rounded-3xl bg-white p-6 text-[#0F172A] shadow-2xl sm:p-8">
      <p className="text-sm text-text-secondary">To Asha</p>
      <p className="mt-3 rounded-2xl rounded-bl-sm bg-[#EEEDFC] p-5 leading-relaxed">
        Hi Asha, your order A-1042 is on its way. It arrives tomorrow.
      </p>
      <ul className="mt-6 space-y-3">
        {statuses.map(([label, time]) => (
          <li key={label} className="flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-accent-cyan" aria-hidden="true" />
            <span className="font-medium">{label}</span>
            <span className="ml-auto text-sm text-text-secondary">{time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
