"use client";

import { FormEvent, useMemo, useState } from "react";

type Task = { id: number; title: string; category: string; time: string; done: boolean };
const initialTasks: Task[] = [
  { id: 1, title: "Review project proposal", category: "Work", time: "09:30 AM", done: true },
  { id: 2, title: "Send the follow-up email", category: "Work", time: "10:00 AM", done: true },
  { id: 3, title: "Pick up groceries for dinner", category: "Personal", time: "12:30 PM", done: false },
  { id: 4, title: "Take a proper lunch break", category: "Wellbeing", time: "01:00 PM", done: false },
  { id: 5, title: "Finish the homepage wireframes", category: "Work", time: "02:30 PM", done: false },
  { id: 6, title: "Go for an evening walk", category: "Wellbeing", time: "05:30 PM", done: false },
];
const filters = ["All tasks", "In progress", "Completed"] as const;
type Filter = typeof filters[number];

export default function Home() {
  const [tasks, setTasks] = useState(initialTasks);
  const today = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric" }).format(new Date()).toUpperCase();
  const [filter, setFilter] = useState<Filter>("All tasks");
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const completed = tasks.filter((task) => task.done).length;
  const visibleTasks = useMemo(() => tasks.filter((task) => {
    const matchesFilter = filter === "All tasks" || (filter === "Completed" ? task.done : !task.done);
    return matchesFilter && task.title.toLowerCase().includes(query.toLowerCase());
  }), [tasks, filter, query]);

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setTasks((current) => [...current, { id: Date.now(), title, category: "Personal", time: "Anytime", done: false }]);
    setDraft("");
  }

  function toggleTask(id: number) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  }

  return (
    <main className="min-h-screen px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between border-b border-[#e9ebe7] pb-5">
          <a href="#" className="flex items-center gap-2.5 text-[18px] font-semibold tracking-[-.04em]"><span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#48775e] text-sm text-white">d</span>daymark<span className="ml-1 text-xs font-normal tracking-normal text-[#929790]">PERSONAL</span></a>
          <div className="flex items-center gap-3"><span className="hidden text-sm text-[#858a84] sm:block">Your space, at your pace</span><div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8e6dc] text-xs font-semibold text-[#5e625b]">JD</div></div>
        </header>

        <section className="grid gap-10 pb-16 pt-12 md:grid-cols-[1fr_270px] md:items-end md:pt-16">
          <div><p className="mb-3 text-sm font-medium text-[#66806e]">{today}</p><h1 className="text-4xl font-semibold tracking-[-.055em] sm:text-5xl">Make today <span className="font-normal italic text-[#78917f]">count.</span></h1><p className="mt-4 max-w-md text-[15px] leading-7 text-[#777d76]">A little progress adds up. Take a breath, find your focus, and start where you are.</p></div>
          <div className="rounded-2xl border border-[#e9ebe7] bg-white p-5"><div className="mb-3 flex items-center justify-between"><span className="text-sm font-medium">Today’s progress</span><span className="text-xs text-[#8b9089]">{completed} of {tasks.length} done</span></div><div className="h-2 overflow-hidden rounded-full bg-[#edf0eb]"><div className="h-full rounded-full bg-[#64866e] transition-all" style={{ width: `${tasks.length ? completed / tasks.length * 100 : 0}%` }} /></div><p className="mt-3 text-xs text-[#8b9089]">{tasks.length - completed === 0 ? "Everything is complete. Nice work!" : `You’re finding your rhythm. ${tasks.length - completed} ${tasks.length - completed === 1 ? "task" : "tasks"} to go.`}</p></div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4"><div><h2 className="text-xl font-semibold tracking-tight">Your tasks</h2><p className="mt-1 text-sm text-[#898e87]">A clear list makes room for good work.</p></div><div className="flex rounded-xl bg-[#edeee9] p-1">{filters.map((item) => <button key={item} onClick={() => setFilter(item)} className={`rounded-lg px-3 py-2 text-xs transition ${filter === item ? "bg-white font-medium text-[#303630] shadow-sm" : "text-[#858a84] hover:text-[#303630]"}`}>{item}</button>)}</div></div>

            <form onSubmit={addTask} className="mb-3 flex gap-2 rounded-2xl border border-[#e9ebe7] bg-white p-2 shadow-[0_2px_10px_rgba(32,35,33,.025)]"><span className="flex w-10 items-center justify-center text-xl text-[#9ba49b]">＋</span><input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Add a task to your day..." aria-label="New task" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#a5aaa3]"/><button className="rounded-xl bg-[#48775e] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#365f49]">Add task</button></form>

            <label className="mb-3 flex items-center gap-2 rounded-xl border border-[#e9ebe7] bg-white px-4 py-3 text-[#858a84]"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search your tasks" className="w-full bg-transparent text-sm text-[#303630] outline-none placeholder:text-[#a5aaa3]"/></label>

            <div className="overflow-hidden rounded-2xl border border-[#e9ebe7] bg-white">
              {visibleTasks.length ? visibleTasks.map((task, index) => <article key={task.id} className={`group flex items-center gap-4 px-4 py-4 sm:px-5 ${index ? "border-t border-[#eff0ed]" : ""}`}>
                <button onClick={() => toggleTask(task.id)} aria-label={task.done ? `Mark ${task.title} incomplete` : `Complete ${task.title}`} className={`flex h-[21px] w-[21px] shrink-0 items-center justify-center rounded-full border transition ${task.done ? "border-[#73917b] bg-[#73917b] text-white" : "border-[#d5dad3] hover:border-[#64866e]"}`}>{task.done && <span className="text-[12px]">✓</span>}</button>
                <div className="min-w-0 flex-1"><p className={`truncate text-sm font-medium ${task.done ? "text-[#a0a59f] line-through" : "text-[#363b36]"}`}>{task.title}</p><div className="mt-1.5 flex items-center gap-2"><span className="rounded-md bg-[#f3f4f0] px-2 py-0.5 text-[10px] text-[#7f857d]">{task.category}</span><span className="text-[11px] text-[#a0a59f]">{task.time}</span></div></div>
                <span className="hidden text-xs text-[#a4aaa2] sm:block">{task.done ? "Done" : "Today"}</span>
              </article>) : <div className="px-6 py-12 text-center"><p className="text-sm font-medium">Nothing here just yet</p><p className="mt-1 text-sm text-[#898e87]">Try a different search or add a task above.</p></div>}
            </div>
            <p className="mt-3 px-1 text-xs text-[#a1a69f]">{visibleTasks.length} {visibleTasks.length === 1 ? "task" : "tasks"} shown · Changes stay in this session</p>
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-[#e9ebe7] bg-white p-5"><div className="mb-4 flex items-center justify-between"><div><p className="text-sm font-semibold">A note to yourself</p><p className="mt-1 text-xs text-[#969b94]">A gentle reminder for today</p></div><span className="text-lg">✳</span></div><p className="text-[14px] leading-6 text-[#747a73]">“You don’t have to see the whole staircase, just take the first step.”</p><p className="mt-3 text-xs text-[#9ba098]">— Martin Luther King Jr.</p></div>
            <div className="rounded-2xl bg-[#e9eee8] p-5"><p className="text-sm font-semibold text-[#36473a]">A small reminder</p><p className="mt-2 text-sm leading-6 text-[#657466]">Your list is here to help, not hurry you. Make space for a pause between the plans.</p><div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#59715e]"><span>☼</span> Progress at your own pace</div></div>
          </aside>
        </section>
        <footer className="mt-12 border-t border-[#e9ebe7] py-5 text-center text-xs text-[#a0a59f]">A softer way to get things done.</footer>
      </div>
    </main>
  );
}



