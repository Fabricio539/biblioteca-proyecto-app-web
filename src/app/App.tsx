import { useState, useMemo } from "react";
import { Search, BookOpen, Users, BarChart2, Plus, ArrowRight, CheckCircle, Clock, XCircle, ChevronDown, X, BookMarked, Star, Filter } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Login } from "./components/Login";

// ── Data ──────────────────────────────────────────────────────────────────────

const BOOKS = [
  { id: 1, title: "Ficciones", author: "Jorge Luis Borges", genre: "Fiction", year: 1944, isbn: "978-0-8021-5009-0", copies: 3, available: 2, cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=160&h=220&fit=crop&auto=format", rating: 4.8 },
  { id: 2, title: "Invisible Man", author: "Ralph Ellison", genre: "Fiction", year: 1952, isbn: "978-0-679-72020-1", copies: 2, available: 0, cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=160&h=220&fit=crop&auto=format", rating: 4.6 },
  { id: 3, title: "The Structure of Scientific Revolutions", author: "Thomas S. Kuhn", genre: "Science", year: 1962, isbn: "978-0-226-45808-3", copies: 4, available: 3, cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=160&h=220&fit=crop&auto=format", rating: 4.7 },
  { id: 4, title: "Pedagogy of the Oppressed", author: "Paulo Freire", genre: "Education", year: 1968, isbn: "978-0-8264-1276-8", copies: 2, available: 1, cover: "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?w=160&h=220&fit=crop&auto=format", rating: 4.5 },
  { id: 5, title: "Things Fall Apart", author: "Chinua Achebe", genre: "Fiction", year: 1958, isbn: "978-0-385-47454-2", copies: 5, available: 4, cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=160&h=220&fit=crop&auto=format", rating: 4.7 },
  { id: 6, title: "Gödel, Escher, Bach", author: "Douglas Hofstadter", genre: "Science", year: 1979, isbn: "978-0-465-02656-2", copies: 2, available: 2, cover: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=160&h=220&fit=crop&auto=format", rating: 4.9 },
  { id: 7, title: "One Hundred Years of Solitude", author: "Gabriel García Márquez", genre: "Fiction", year: 1967, isbn: "978-0-06-088328-7", copies: 3, available: 1, cover: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=160&h=220&fit=crop&auto=format", rating: 4.8 },
  { id: 8, title: "The Origins of Totalitarianism", author: "Hannah Arendt", genre: "History", year: 1951, isbn: "978-0-15-670153-2", copies: 2, available: 2, cover: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=160&h=220&fit=crop&auto=format", rating: 4.6 },
];

const MEMBERS = [
  { id: 1, name: "Valentina Morales", email: "v.morales@email.com", joined: "2024-03-12", loans: 4, status: "active" },
  { id: 2, name: "Kwame Asante", email: "kwame.asante@email.com", joined: "2024-01-08", loans: 7, status: "active" },
  { id: 3, name: "Ingrid Larsson", email: "i.larsson@email.com", joined: "2023-11-20", loans: 2, status: "suspended" },
  { id: 4, name: "Ryo Nakamura", email: "ryo.n@email.com", joined: "2024-05-01", loans: 1, status: "active" },
  { id: 5, name: "Amara Diallo", email: "a.diallo@email.com", joined: "2023-09-14", loans: 12, status: "active" },
  { id: 6, name: "Tomás Varga", email: "tomas.v@email.com", joined: "2024-02-27", loans: 3, status: "active" },
];

const LOANS = [
  { id: 1, bookId: 2, memberId: 1, bookTitle: "Invisible Man", memberName: "Valentina Morales", borrowed: "2026-04-10", due: "2026-05-10", returned: null },
  { id: 2, bookId: 7, memberId: 2, bookTitle: "One Hundred Years of Solitude", memberName: "Kwame Asante", borrowed: "2026-04-18", due: "2026-05-18", returned: null },
  { id: 3, bookId: 4, memberId: 5, bookTitle: "Pedagogy of the Oppressed", memberName: "Amara Diallo", borrowed: "2026-03-28", due: "2026-04-28", returned: null, overdue: true },
  { id: 4, bookId: 1, memberId: 3, bookTitle: "Ficciones", memberName: "Ingrid Larsson", borrowed: "2026-04-02", due: "2026-05-02", returned: "2026-04-30" },
  { id: 5, bookId: 3, memberId: 6, bookTitle: "The Structure of Scientific Revolutions", memberName: "Tomás Varga", borrowed: "2026-04-25", due: "2026-05-25", returned: null },
  { id: 6, bookId: 5, memberId: 4, bookTitle: "Things Fall Apart", memberName: "Ryo Nakamura", borrowed: "2026-04-15", due: "2026-05-15", returned: "2026-05-03" },
];

const STATS_DATA = [
  { month: "Ene", prestamos: 24, devoluciones: 20 },
  { month: "Feb", prestamos: 31, devoluciones: 28 },
  { month: "Mar", prestamos: 18, devoluciones: 22 },
  { month: "Abr", prestamos: 42, devoluciones: 35 },
  { month: "May", prestamos: 28, devoluciones: 26 },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

type Tab = "catalogo" | "miembros" | "prestamos" | "estadisticas";

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; cls: string }> = {
    active: { label: "Activo", cls: "bg-[#2C4A3E] text-[#F5F0E8]" },
    suspended: { label: "Suspendido", cls: "bg-[#C4472A] text-[#FFFDF7]" },
    overdue: { label: "Vencido", cls: "bg-[#C4472A] text-[#FFFDF7]" },
    returned: { label: "Devuelto", cls: "bg-[#E8E2D4] text-[#6B5E4A]" },
    loan: { label: "Prestado", cls: "bg-[#8B6914] text-[#FFFDF7]" },
  };
  const s = map[status] ?? { label: status, cls: "bg-muted text-muted-foreground" };
  return (
    <span className={`inline-block font-mono text-[10px] font-medium tracking-widest uppercase px-2 py-0.5 ${s.cls}`}>
      {s.label}
    </span>
  );
}

// ── Modal ─────────────────────────────────────────────────────────────────────

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-card w-full max-w-lg mx-4 border border-border">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="font-['Roboto_Slab'] text-base font-semibold text-foreground tracking-tight">{title}</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <X size={18} />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

// ── Book Card ─────────────────────────────────────────────────────────────────

function BookCard({ book, onLoan }: { book: typeof BOOKS[0]; onLoan: (b: typeof BOOKS[0]) => void }) {
  const unavailable = book.available === 0;
  return (
    <div className="group flex gap-0 border border-border bg-card hover:shadow-md transition-shadow">
      <div className="w-20 flex-shrink-0 bg-muted overflow-hidden">
        <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
      </div>
      <div className="flex flex-col p-4 gap-1 flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-['Roboto_Slab'] text-sm font-semibold text-foreground leading-tight line-clamp-2">{book.title}</h3>
          <span className="flex-shrink-0 font-mono text-[10px] text-muted-foreground mt-0.5">{book.year}</span>
        </div>
        <p className="text-xs text-muted-foreground font-['DM_Sans']">{book.author}</p>
        <div className="flex items-center gap-1 mt-0.5">
          <Star size={10} className="text-[#8B6914] fill-[#8B6914]" />
          <span className="font-mono text-[10px] text-[#8B6914]">{book.rating}</span>
          <span className="ml-2 font-mono text-[10px] text-muted-foreground tracking-wider uppercase">{book.genre}</span>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="font-mono text-[10px] text-muted-foreground">
            {book.available}/{book.copies} disponibles
          </span>
          <button
            onClick={() => !unavailable && onLoan(book)}
            disabled={unavailable}
            className={`text-[10px] font-mono uppercase tracking-wider px-2 py-1 transition-colors ${
              unavailable
                ? "bg-muted text-muted-foreground cursor-not-allowed"
                : "bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground"
            }`}
          >
            {unavailable ? "No disponible" : "Prestar"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Tabs ──────────────────────────────────────────────────────────────────────

const TAB_LABELS: Record<Tab, string> = {
  catalogo: "Catálogo",
  miembros: "Miembros",
  prestamos: "Préstamos",
  estadisticas: "Estadísticas",
};

// ── Catalog Section ───────────────────────────────────────────────────────────

function CatalogSection() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("Todos");
  const [loanBook, setLoanBook] = useState<typeof BOOKS[0] | null>(null);
  const [addOpen, setAddOpen] = useState(false);

  const genres = ["Todos", ...Array.from(new Set(BOOKS.map(b => b.genre)))];
  const filtered = useMemo(() =>
    BOOKS.filter(b =>
      (genre === "Todos" || b.genre === genre) &&
      (b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.author.toLowerCase().includes(search.toLowerCase()))
    ), [search, genre]);

  return (
    <div className="flex flex-col gap-6">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar título o autor…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 text-sm bg-input-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring font-['DM_Sans']"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={13} className="text-muted-foreground" />
          <div className="flex gap-1 flex-wrap">
            {genres.map(g => (
              <button
                key={g}
                onClick={() => setGenre(g)}
                className={`font-mono text-[10px] uppercase tracking-wider px-2 py-1 transition-colors ${
                  genre === g ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
          <button
            onClick={() => setAddOpen(true)}
            className="flex items-center gap-1.5 bg-accent text-accent-foreground px-3 py-2 text-[11px] font-mono uppercase tracking-wider hover:opacity-90 transition-opacity ml-2"
          >
            <Plus size={12} /> Añadir
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {filtered.map(b => <BookCard key={b.id} book={b} onLoan={setLoanBook} />)}
      </div>
      {filtered.length === 0 && (
        <div className="py-16 text-center text-muted-foreground font-['DM_Sans'] text-sm">
          No se encontraron libros.
        </div>
      )}

      {/* Loan Modal */}
      {loanBook && (
        <Modal title="Registrar Préstamo" onClose={() => setLoanBook(null)}>
          <div className="flex flex-col gap-4">
            <div className="flex gap-3 items-start p-3 bg-muted">
              <BookOpen size={16} className="text-muted-foreground mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-['Roboto_Slab'] text-sm font-semibold">{loanBook.title}</p>
                <p className="text-xs text-muted-foreground">{loanBook.author}</p>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-1">Miembro</label>
                <select className="w-full bg-input-background border border-border text-foreground px-3 py-2 text-sm font-['DM_Sans'] focus:outline-none focus:ring-1 focus:ring-ring">
                  {MEMBERS.filter(m => m.status === "active").map(m => (
                    <option key={m.id}>{m.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-1">Fecha de devolución</label>
                <input type="date" defaultValue="2026-06-05" className="w-full bg-input-background border border-border text-foreground px-3 py-2 text-sm font-['DM_Sans'] focus:outline-none focus:ring-1 focus:ring-ring" />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setLoanBook(null)} className="px-4 py-2 text-xs font-mono uppercase tracking-wider border border-border text-muted-foreground hover:text-foreground transition-colors">Cancelar</button>
              <button onClick={() => setLoanBook(null)} className="px-4 py-2 text-xs font-mono uppercase tracking-wider bg-primary text-primary-foreground hover:opacity-90 transition-opacity">Confirmar</button>
            </div>
          </div>
        </Modal>
      )}

      {/* Add Book Modal */}
      {addOpen && (
        <Modal title="Añadir Libro" onClose={() => setAddOpen(false)}>
          <div className="flex flex-col gap-3">
            {["Título", "Autor", "ISBN", "Género", "Año de publicación", "Nº de ejemplares"].map(f => (
              <div key={f}>
                <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-1">{f}</label>
                <input type="text" className="w-full bg-input-background border border-border text-foreground px-3 py-2 text-sm font-['DM_Sans'] focus:outline-none focus:ring-1 focus:ring-ring" />
              </div>
            ))}
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setAddOpen(false)} className="px-4 py-2 text-xs font-mono uppercase tracking-wider border border-border text-muted-foreground hover:text-foreground transition-colors">Cancelar</button>
              <button onClick={() => setAddOpen(false)} className="px-4 py-2 text-xs font-mono uppercase tracking-wider bg-primary text-primary-foreground hover:opacity-90 transition-opacity">Guardar</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── Members Section ───────────────────────────────────────────────────────────

function MembersSection() {
  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);

  const filtered = MEMBERS.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar nombre o correo…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 text-sm bg-input-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring font-['DM_Sans']"
          />
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="flex items-center gap-1.5 bg-accent text-accent-foreground px-3 py-2 text-[11px] font-mono uppercase tracking-wider hover:opacity-90 transition-opacity self-start sm:self-auto"
        >
          <Plus size={12} /> Nuevo Miembro
        </button>
      </div>

      <div className="border border-border overflow-hidden">
        <table className="w-full text-sm font-['DM_Sans']">
          <thead>
            <tr className="bg-primary text-primary-foreground">
              {["Miembro", "Correo", "Alta", "Préstamos", "Estado"].map(h => (
                <th key={h} className="text-left font-mono text-[10px] uppercase tracking-widest px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((m, i) => (
              <tr key={m.id} className={`border-t border-border hover:bg-muted/50 transition-colors ${i % 2 === 0 ? "bg-card" : "bg-background"}`}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-[10px] font-mono font-medium flex-shrink-0">
                      {m.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                    </div>
                    <span className="font-medium text-sm text-foreground">{m.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{m.email}</td>
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{m.joined}</td>
                <td className="px-4 py-3 font-mono text-xs text-foreground text-center">{m.loans}</td>
                <td className="px-4 py-3"><StatusBadge status={m.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-10 text-center text-muted-foreground text-sm">Sin resultados.</div>
        )}
      </div>

      {addOpen && (
        <Modal title="Nuevo Miembro" onClose={() => setAddOpen(false)}>
          <div className="flex flex-col gap-3">
            {["Nombre completo", "Correo electrónico", "Teléfono", "Documento de identidad"].map(f => (
              <div key={f}>
                <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-1">{f}</label>
                <input type="text" className="w-full bg-input-background border border-border text-foreground px-3 py-2 text-sm font-['DM_Sans'] focus:outline-none focus:ring-1 focus:ring-ring" />
              </div>
            ))}
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setAddOpen(false)} className="px-4 py-2 text-xs font-mono uppercase tracking-wider border border-border text-muted-foreground hover:text-foreground transition-colors">Cancelar</button>
              <button onClick={() => setAddOpen(false)} className="px-4 py-2 text-xs font-mono uppercase tracking-wider bg-primary text-primary-foreground hover:opacity-90 transition-opacity">Registrar</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── Loans Section ─────────────────────────────────────────────────────────────

function LoansSection() {
  const [filter, setFilter] = useState<"todos" | "activos" | "vencidos" | "devueltos">("todos");

  const filtered = LOANS.filter(l => {
    if (filter === "activos") return !l.returned && !l.overdue;
    if (filter === "vencidos") return l.overdue;
    if (filter === "devueltos") return !!l.returned;
    return true;
  });

  const loanStatus = (l: typeof LOANS[0]) => {
    if (l.returned) return "returned";
    if (l.overdue) return "overdue";
    return "loan";
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex gap-1">
        {(["todos", "activos", "vencidos", "devueltos"] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`font-mono text-[10px] uppercase tracking-wider px-3 py-1.5 transition-colors ${
              filter === f ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground hover:border-foreground hover:text-foreground"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        {filtered.map(l => (
          <div key={l.id} className="flex items-center gap-4 px-4 py-3 border border-border bg-card hover:bg-muted/30 transition-colors">
            <div className={`w-1 self-stretch flex-shrink-0 ${l.overdue ? "bg-accent" : l.returned ? "bg-muted-foreground" : "bg-secondary"}`} />
            <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <div>
                <p className="font-['Roboto_Slab'] text-sm font-semibold text-foreground truncate">{l.bookTitle}</p>
                <p className="text-xs text-muted-foreground font-['DM_Sans']">{l.memberName}</p>
              </div>
              <div className="flex flex-col sm:items-center">
                <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">Préstamo</span>
                <span className="font-mono text-xs text-foreground">{l.borrowed}</span>
              </div>
              <div className="flex flex-col sm:items-end">
                <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                  {l.returned ? "Devuelto" : "Vence"}
                </span>
                <span className={`font-mono text-xs ${l.overdue ? "text-accent font-semibold" : "text-foreground"}`}>
                  {l.returned ?? l.due}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <StatusBadge status={loanStatus(l)} />
              {!l.returned && (
                <button className="text-[10px] font-mono uppercase tracking-wider px-2 py-1 border border-border text-muted-foreground hover:border-foreground hover:text-foreground transition-colors whitespace-nowrap">
                  Devolver
                </button>
              )}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="py-12 text-center text-muted-foreground font-['DM_Sans'] text-sm">Sin registros.</div>
        )}
      </div>
    </div>
  );
}

// ── Stats Section ─────────────────────────────────────────────────────────────

function StatsSection() {
  const totalBooks = BOOKS.reduce((s, b) => s + b.copies, 0);
  const availableBooks = BOOKS.reduce((s, b) => s + b.available, 0);
  const activeLoans = LOANS.filter(l => !l.returned).length;
  const overdueLoans = LOANS.filter(l => l.overdue).length;

  const genreData = Object.entries(
    BOOKS.reduce((acc, b) => { acc[b.genre] = (acc[b.genre] || 0) + b.copies; return acc; }, {} as Record<string, number>)
  ).map(([name, total]) => ({ name, total }));

  const COLORS = ["#C4472A", "#2C4A3E", "#8B6914", "#1A3A5C", "#5C2A6B"];

  const kpis = [
    { label: "Libros en catálogo", value: totalBooks, icon: BookOpen, color: "#2C4A3E" },
    { label: "Disponibles ahora", value: availableBooks, icon: CheckCircle, color: "#8B6914" },
    { label: "Préstamos activos", value: activeLoans, icon: Clock, color: "#1A3A5C" },
    { label: "Vencidos", value: overdueLoans, icon: XCircle, color: "#C4472A" },
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {kpis.map(k => (
          <div key={k.label} className="border border-border bg-card p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{k.label}</span>
              <k.icon size={14} style={{ color: k.color }} />
            </div>
            <span className="font-['Roboto_Slab'] text-3xl font-bold" style={{ color: k.color }}>{k.value}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar chart */}
        <div className="border border-border bg-card p-5">
          <p className="font-['Roboto_Slab'] text-sm font-semibold text-foreground mb-4">Actividad mensual — 2026</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={STATS_DATA} barGap={4}>
              <XAxis dataKey="month" tick={{ fontSize: 10, fontFamily: "DM Mono", fill: "#6B5E4A" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fontFamily: "DM Mono", fill: "#6B5E4A" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "#FFFDF7", border: "1px solid rgba(26,18,8,0.12)", borderRadius: 0, fontSize: 11, fontFamily: "DM Mono" }}
                cursor={{ fill: "rgba(26,18,8,0.04)" }}
              />
              <Bar dataKey="prestamos" name="Préstamos" fill="#2C4A3E" radius={0} />
              <Bar dataKey="devoluciones" name="Devoluciones" fill="#C4472A" radius={0} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-3">
            <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-[#2C4A3E] flex-shrink-0" /><span className="font-mono text-[10px] text-muted-foreground">Préstamos</span></div>
            <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-[#C4472A] flex-shrink-0" /><span className="font-mono text-[10px] text-muted-foreground">Devoluciones</span></div>
          </div>
        </div>

        {/* Genre breakdown */}
        <div className="border border-border bg-card p-5">
          <p className="font-['Roboto_Slab'] text-sm font-semibold text-foreground mb-4">Ejemplares por género</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={genreData} layout="vertical" barSize={14}>
              <XAxis type="number" tick={{ fontSize: 10, fontFamily: "DM Mono", fill: "#6B5E4A" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fontFamily: "DM Mono", fill: "#6B5E4A" }} axisLine={false} tickLine={false} width={68} />
              <Tooltip
                contentStyle={{ background: "#FFFDF7", border: "1px solid rgba(26,18,8,0.12)", borderRadius: 0, fontSize: 11, fontFamily: "DM Mono" }}
                cursor={{ fill: "rgba(26,18,8,0.04)" }}
              />
              <Bar dataKey="total" name="Ejemplares" radius={0}>
                {genreData.map((_, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top books */}
      <div className="border border-border bg-card p-5">
        <p className="font-['Roboto_Slab'] text-sm font-semibold text-foreground mb-4">Libros mejor valorados</p>
        <div className="flex flex-col divide-y divide-border">
          {[...BOOKS].sort((a, b) => b.rating - a.rating).slice(0, 5).map((b, i) => (
            <div key={b.id} className="flex items-center gap-4 py-3">
              <span className="font-mono text-xs text-muted-foreground w-5 text-right">{i + 1}</span>
              <div className="flex-1 min-w-0">
                <p className="font-['Roboto_Slab'] text-sm font-semibold text-foreground truncate">{b.title}</p>
                <p className="text-xs text-muted-foreground">{b.author}</p>
              </div>
              <div className="flex items-center gap-1">
                <Star size={11} className="text-[#8B6914] fill-[#8B6914]" />
                <span className="font-mono text-xs text-foreground">{b.rating}</span>
              </div>
              <ArrowRight size={12} className="text-muted-foreground" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [tab, setTab] = useState<Tab>("catalogo");

  const totalLoans = LOANS.filter(l => !l.returned).length;
  const overdueCount = LOANS.filter(l => l.overdue).length;

  // Show login screen if not authenticated
  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen flex" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 bg-primary text-primary-foreground flex flex-col hidden lg:flex">
        {/* Logo */}
        <div className="px-6 py-6 border-b border-white/10">
          <div className="flex items-center gap-2">
            <BookMarked size={18} className="text-[#C4472A]" />
            <span className="font-['Roboto_Slab'] text-sm font-bold tracking-tight text-primary-foreground">Biblioteca</span>
          </div>
          <p className="font-mono text-[9px] text-white/40 uppercase tracking-widest mt-1">Sistema de Gestión</p>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-0.5 px-3 py-4 flex-1">
          {(Object.keys(TAB_LABELS) as Tab[]).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex items-center gap-3 px-3 py-2.5 text-left transition-colors ${
                tab === t
                  ? "bg-white/10 text-primary-foreground"
                  : "text-white/50 hover:text-white/80 hover:bg-white/5"
              }`}
            >
              {t === "catalogo" && <BookOpen size={14} />}
              {t === "miembros" && <Users size={14} />}
              {t === "prestamos" && <Clock size={14} />}
              {t === "estadisticas" && <BarChart2 size={14} />}
              <span className="font-['DM_Sans'] text-sm">{TAB_LABELS[t]}</span>
              {t === "prestamos" && totalLoans > 0 && (
                <span className="ml-auto font-mono text-[9px] bg-[#C4472A] text-white px-1.5 py-0.5">{totalLoans}</span>
              )}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/10">
          {overdueCount > 0 && (
            <div className="flex items-center gap-2 bg-[#C4472A]/20 px-3 py-2">
              <XCircle size={12} className="text-[#C4472A]" />
              <span className="font-mono text-[10px] text-[#C4472A] uppercase tracking-wider">{overdueCount} vencido{overdueCount > 1 ? "s" : ""}</span>
            </div>
          )}
          <p className="font-mono text-[9px] text-white/20 mt-3">v2.4.1 · Mayo 2026</p>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 bg-background">
        {/* Top bar */}
        <header className="h-14 border-b border-border bg-card flex items-center justify-between px-6 flex-shrink-0">
          <div className="flex items-center gap-4">
            {/* Mobile icon */}
            <BookMarked size={16} className="text-[#C4472A] lg:hidden" />
            <div>
              <h1 className="font-['Roboto_Slab'] text-sm font-semibold text-foreground leading-none">{TAB_LABELS[tab]}</h1>
              <p className="font-mono text-[10px] text-muted-foreground mt-0.5 uppercase tracking-wider">Biblioteca Central · 5 May 2026</p>
            </div>
          </div>
          {/* Mobile tab strip */}
          <div className="flex gap-1 lg:hidden">
            {(Object.keys(TAB_LABELS) as Tab[]).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`p-1.5 transition-colors ${tab === t ? "text-foreground" : "text-muted-foreground"}`}
              >
                {t === "catalogo" && <BookOpen size={15} />}
                {t === "miembros" && <Users size={15} />}
                {t === "prestamos" && <Clock size={15} />}
                {t === "estadisticas" && <BarChart2 size={15} />}
              </button>
            ))}
          </div>
          <div className="hidden lg:flex items-center gap-3">
            <div className="w-7 h-7 bg-secondary text-secondary-foreground flex items-center justify-center font-mono text-[10px] font-medium">
              AB
            </div>
            <span className="font-['DM_Sans'] text-sm text-muted-foreground">Administrador</span>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto px-6 py-6 scrollbar-thin">
          {tab === "catalogo" && <CatalogSection />}
          {tab === "miembros" && <MembersSection />}
          {tab === "prestamos" && <LoansSection />}
          {tab === "estadisticas" && <StatsSection />}
        </main>
      </div>
    </div>
  );
}
