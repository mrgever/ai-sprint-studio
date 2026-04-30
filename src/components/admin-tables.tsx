type BookingRecord = {
  id: string;
  name: string;
  email: string;
  phone: string;
  course: string;
  status: string;
  created_at: string;
};

type LeadRecord = {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  teamSize: string;
  goals: string;
  status: string;
  created_at: string;
};

type AdminTablesProps = {
  bookings: BookingRecord[];
  leads: LeadRecord[];
  bookingsError?: string;
  leadsError?: string;
};

export function AdminTables({
  bookings,
  leads,
  bookingsError,
  leadsError,
}: AdminTablesProps) {
  return (
    <div className="space-y-10">
      <SectionCard title="Bookings" error={bookingsError}>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-black/8 text-neutral-500">
              <tr>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Created</TableHead>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id} className="border-b border-black/5 align-top">
                  <TableCell>{booking.name}</TableCell>
                  <TableCell>{booking.email}</TableCell>
                  <TableCell>{booking.phone}</TableCell>
                  <TableCell>{booking.course}</TableCell>
                  <TableCell>{formatDate(booking.created_at)}</TableCell>
                </tr>
              ))}
            </tbody>
          </table>
          {!bookings.length ? (
            <p className="py-8 text-neutral-500">No bookings yet.</p>
          ) : null}
        </div>
      </SectionCard>

      <SectionCard title="Company leads" error={leadsError}>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-black/8 text-neutral-500">
              <tr>
                <TableHead>Name</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Team</TableHead>
                <TableHead>Goals</TableHead>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="border-b border-black/5 align-top">
                  <TableCell>{lead.name}</TableCell>
                  <TableCell>{lead.company}</TableCell>
                  <TableCell>{lead.email}</TableCell>
                  <TableCell>{lead.phone}</TableCell>
                  <TableCell>{lead.teamSize}</TableCell>
                  <TableCell>{lead.goals}</TableCell>
                </tr>
              ))}
            </tbody>
          </table>
          {!leads.length ? <p className="py-8 text-neutral-500">No company leads yet.</p> : null}
        </div>
      </SectionCard>
    </div>
  );
}

function SectionCard({
  title,
  error,
  children,
}: {
  title: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[2rem] border border-black/6 bg-white p-8 shadow-[0_18px_55px_rgba(15,23,42,0.06)]">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          {title}
        </h2>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
      </div>
      {children}
    </section>
  );
}

function TableHead({ children }: { children: React.ReactNode }) {
  return <th className="py-3 pr-6 font-medium">{children}</th>;
}

function TableCell({ children }: { children: React.ReactNode }) {
  return <td className="py-4 pr-6 text-neutral-700">{children}</td>;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}
