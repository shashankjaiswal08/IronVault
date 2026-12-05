import { Suspense } from "react";
import connectDB from "@/lib/db";
import Inquiry from "@/models/Inquiry";
import InquiriesTable from "@/components/admin/InquiriesTable";

await connectDB();
const docs = await Inquiry.find({}).sort({ createdAt: -1 }).lean();

const serialized = docs.map((doc) => ({
  _id: String(doc._id),
  name: doc.name,
  email: doc.email,
  message: doc.message,
  status: doc.status,
  emailStatus: doc.emailStatus,
  createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : "",
}));

function InquiriesContent() {
  return (
    <div className="space-y-8 font-bio-rhyme">
      <div className="border-b border-accent/20 pb-6">
        <p className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">
          Leads Management
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
          Inquiries ({serialized.length})
        </h1>
        <p className="mt-1 text-sm text-white/55">
          View, filter, update status, reply, or remove contact form
          submissions.
        </p>
      </div>

      <InquiriesTable initialInquiries={serialized} />
    </div>
  );
}

export default function InquiriesPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-accent font-bio-rhyme text-sm uppercase tracking-widest">
          Loading Inquiries...
        </div>
      }
    >
      <InquiriesContent />
    </Suspense>
  );
}
