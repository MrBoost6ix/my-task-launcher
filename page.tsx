"use client";

import React, { useState, useEffect } from "react";
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  Plus, 
  Trash2, 
  ExternalLink, 
  Layers, 
  CheckSquare, 
  AlertCircle,
  TrendingUp,
  Sparkles
} from "lucide-react";

// Types
interface Task {
  id: string;
  title: string;
  category: string;
  priority: "Low" | "Medium" | "High";
  completed: boolean;
  createdAt: string;
}

interface LauncherLink {
  name: string;
  url: string;
  icon: string;
  category: string;
}

export default function Dashboard() {
  // --- STATE ---
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskCategory, setTaskCategory] = useState("General");
  const [taskPriority, setTaskPriority] = useState<"Low" | "Medium" | "High">("Medium");
  const [filter, setFilter] = useState<"All" | "Active" | "Completed">("All");

  // Initial Seed Launcher Links
  const [links] = useState<LauncherLink[]>([
    { name: "GitHub", url: "https://github.com", icon: "🐙", category: "Dev" },
    { name: "Vercel", url: "https://vercel.com", icon: "▲", category: "Dev" },
    { name: "ChatGPT", url: "https://chatgpt.com", icon: "🤖", category: "AI" },
    { name: "Claude", url: "https://claude.ai", icon: "🧠", category: "AI" },
  ]);

  // --- LOCAL STORAGE PERSISTENCE ---
  useEffect(() => {
    const savedTasks = localStorage.getItem("mr_boost_tasks");
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.error("Error parsing tasks from localStorage", e);
      }
    } else {
      // Seed data if empty
      const defaultTasks: Task[] = [
        { id: "1", title: "Review infrastructure blueprint", category: "Dev", priority: "High", completed: false, createdAt: new Date().toISOString() },
        { id: "2", title: "Check Vercel deployment status", category: "Dev", priority: "Medium", completed: true, createdAt: new Date().toISOString() },
      ];
      setTasks(defaultTasks);
      localStorage.setItem("mr_boost_tasks", JSON.stringify(defaultTasks));
    }
  }, []);

  const saveTasksToStorage = (updatedTasks: Task[]) => {
    setTasks(updatedTasks);
    localStorage.setItem("mr_boost_tasks", JSON.stringify(updatedTasks));
  };

  // --- HANDLERS ---
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: taskTitle.trim(),
      category: taskCategory,
      priority: taskPriority,
      completed: false,
      createdAt: new Date().toISOString()
    };

    const updated = [newTask, ...tasks];
    saveTasksToStorage(updated);
    setTaskTitle("");
  };

  const toggleTask = (id: string) => {
    const updated = tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasksToStorage(updated);
  };

  const deleteTask = (id: string) => {
    const updated = tasks.filter(task => task.id !== id);
    saveTasksToStorage(updated);
  };

  // --- CALCULATIONS ---
  const filteredTasks = tasks.filter(task => {
    if (filter === "Active") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  const completedCount = tasks.filter(t => t.completed).length;
  const activeCount = tasks.length - completedCount;
  const completionRate = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30">
      {/* Top Banner Accent */}
      <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header Element */}
        <header className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-800 pb-6 mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent flex items-center gap-2">
              <Layers className="text-indigo-400 w-8 h-8" /> Command Center
            </h1>
            <p className="text-sm text-slate-400 mt-1">Unified Task Management & Application Launcher</p>
          </div>
          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Vercel Live
            </span>
          </div>
        </header>

        {/* Stats Strip */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Active Pipeline</p>
              <h3 className="text-2xl font-bold text-white mt-1">{activeCount} Tasks</h3>
            </div>
            <div className="p-3 rounded-lg bg-indigo-500/10 text-indigo-400">
              <Clock className="w-6 h-6" />
            </div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Completed Output</p>
              <h3 className="text-2xl font-bold text-white mt-1">{completedCount} Tasks</h3>
            </div>
            <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400">
              <CheckSquare className="w-6 h-6" />
            </div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Velocity Rate</p>
              <h3 className="text-2xl font-bold text-white mt-1">{completionRate}%</h3>
            </div>
            <div className="p-3 rounded-lg bg-purple-500/10 text-purple-400">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
        </section>

        {/* Main Grid Layout */}
        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Columns: Tasks Core */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Form to Add Task */}
            <section className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Plus className="text-indigo-400 w-5 h-5" /> Initialize New Task
              </h2>
              <form onSubmit={handleAddTask} className="space-y-4">
                <div>
                  <input
                    type="text"
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                    placeholder="Enter explicit task objective..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Category</label>
                    <select
                      value={taskCategory}
                      onChange={(e) => setTaskCategory(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                    >
                      <option value="General">General</option>
                      <option value="Dev">Development</option>
                      <option value="Infrastructure">Infrastructure</option>
                      <option value="Automation">Automation</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Priority Engine</label>
                    <select
                      value={taskPriority}
                      onChange={(e) => setTaskPriority(e.target.value as any)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                    >
                      <option value="Low">Low Priority</option>
                      <option value="Medium">Medium Priority</option>
                      <option value="High">High Priority</option>
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/10 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                >
                  <Plus className="w-4 h-4" /> Deploy Task
                </button>
              </form>
            </section>

            {/* Task Interactive Log */}
            <section className="bg-slate-900 border border-slate-800 rounded-xl shadow-xl overflow-hidden">
              <div className="p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <CheckSquare className="text-indigo-400 w-5 h-5" /> Active Task Log
                </h2>
                
                {/* Control Filters */}
                <div className="flex rounded-lg bg-slate-950 p-1 border border-slate-800/60 self-start sm:self-auto">
                  {(["All", "Active", "Completed"] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setFilter(type)}
                      className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                        filter === type
                          ? "bg-indigo-600 text-white shadow"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Items Container */}
              <div className="divide-y divide-slate-800/60 max-h-[480px] overflow-y-auto custom-scrollbar">
                {filteredTasks.length === 0 ? (
                  <div className="p-8 text-center text-slate-500 flex flex-col items-center justify-center gap-2">
                    <AlertCircle className="w-8 h-8 text-slate-600" />
                    <p className="text-sm">No tasks register inside this specific filter matrix.</p>
                  </div>
                ) : (
                  filteredTasks.map((task) => (
                    <div
                      key={task.id}
                      className={`p-4 flex items-start justify-between gap-4 transition-colors hover:bg-slate-850/40 ${
                        task.completed ? "bg-slate-950/40" : ""
                      }`}
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <button
                          onClick={() => toggleTask(task.id)}
                          className={`mt-0.5 text-slate-400 hover:text-indigo-400 transition-colors shrink-0`}
                        >
                          {task.completed ? (
                            <CheckCircle2 className="w-5 h-5 text-indigo-500" />
                          ) : (
                            <Circle className="w-5 h-5" />
                          )}
                        </button>
                        <div className="min-w-0 flex-1">
                          <p className={`text-sm font-medium ${task.completed ? "line-through text-slate-500" : "text-slate-200"}`}>
                            {task.title}
                          </p>
                          <div className="flex flex-wrap gap-2 mt-1.5 items-center">
                            <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-400 border border-slate-700/50">
                              {task.category}
                            </span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                              task.priority === "High" 
                                ? "bg-rose-500/10 text-rose-400 border-rose-500/20" 
                                : task.priority === "Medium"
                                ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                : "bg-slate-800 text-slate-400 border-slate-700"
                            }`}>
                              {task.priority}
                            </span>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="text-slate-500 hover:text-rose-400 p-1 rounded transition-colors shrink-0"
                        title="Purge Task"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </section>

          </div>

          {/* Right Column: Execution Launcher */}
          <div className="space-y-6">
            
            <section className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-xl">
              <h2 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
                <Sparkles className="text-indigo-400 w-5 h-5" /> Quick Launcher
              </h2>
              <p className="text-xs text-slate-400 mb-4">Direct execution links to foundational tools</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {links.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-900 group transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg bg-slate-900 p-1.5 rounded-md border border-slate-800 group-hover:bg-slate-950">{link.icon}</span>
                      <div>
                        <p className="text-sm font-semibold text-slate-200 group-hover:text-indigo-400 transition-colors">{link.name}</p>
                        <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500">{link.category}</p>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-600 group-hover:text-slate-400 transition-colors" />
                  </a>
                ))}
              </div>
            </section>

            {/* Micro Deployment Instructions */}
            <section className="bg-gradient-to-br from-indigo-950/40 to-slate-900 border border-indigo-900/30 rounded-xl p-5">
              <h3 className="text-sm font-bold text-white mb-2">Vercel & GitHub Deployment</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                This client build is independent and utilizes isolated localStorage mechanics. Run locally, commit changes to your preferred Git repository, and bind the repo context straight inside Vercel for immediate global hosting execution.
              </p>
            </section>

          </div>

        </main>
      </div>
    </div>
  );
}
