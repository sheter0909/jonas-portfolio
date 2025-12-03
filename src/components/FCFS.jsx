import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiPlay } from "react-icons/fi";
import { MdRefresh } from "react-icons/md";

const FCFS = () => {
  const [processes, setProcesses] = useState([
    { id: 1, arrivalTime: 0, burstTime: 8, completed: false, startTime: null, endTime: null },
    { id: 2, arrivalTime: 1, burstTime: 4, completed: false, startTime: null, endTime: null },
    { id: 3, arrivalTime: 2, burstTime: 2, completed: false, startTime: null, endTime: null },
  ]);

  const [executing, setExecuting] = useState(false);
  const [results, setResults] = useState(null);

  const timeUnitWidth = 40; // pixels per unit time for Gantt chart

  const calculateFCFS = () => {
    setExecuting(true);
    const sorted = [...processes].sort((a, b) => a.arrivalTime - b.arrivalTime);
    const results = [];
    let currentTime = 0;

    sorted.forEach((process) => {
      const startTime = Math.max(currentTime, process.arrivalTime);
      const endTime = startTime + process.burstTime;
      const waitTime = startTime - process.arrivalTime;
      const turnAroundTime = endTime - process.arrivalTime;

      results.push({
        ...process,
        startTime,
        endTime,
        waitTime,
        turnAroundTime,
      });

      currentTime = endTime;
    });

    const avgWaitTime =
      results.reduce((sum, p) => sum + p.waitTime, 0) / results.length;
    const avgTurnAroundTime =
      results.reduce((sum, p) => sum + p.turnAroundTime, 0) / results.length;

    setResults({
      processes: results,
      avgWaitTime: avgWaitTime.toFixed(2),
      avgTurnAroundTime: avgTurnAroundTime.toFixed(2),
      totalTime: Math.max(...results.map((p) => p.endTime)),
    });

    setTimeout(() => setExecuting(false), 1500);
  };

  const reset = () => {
    setProcesses([
      { id: 1, arrivalTime: 0, burstTime: 8, completed: false, startTime: null, endTime: null },
      { id: 2, arrivalTime: 1, burstTime: 4, completed: false, startTime: null, endTime: null },
      { id: 3, arrivalTime: 2, burstTime: 2, completed: false, startTime: null, endTime: null },
    ]);
    setResults(null);
  };

  const addProcess = () => {
    setProcesses((prev) => {
      const nextId = prev.length ? Math.max(...prev.map((p) => p.id)) + 1 : 1;
      return [
        ...prev,
        {
          id: nextId,
          arrivalTime: 0,
          burstTime: 1,
          completed: false,
          startTime: null,
          endTime: null,
        },
      ];
    });
  };

  const handleInputChange = (id, field, value) => {
    setProcesses(
      processes.map((p) =>
        p.id === id ? { ...p, [field]: parseInt(value) || 0 } : p
      )
    );
  };

  // Build segments for Gantt chart so bars align with the time axis (including idle time)
  const ganttSegments = React.useMemo(() => {
    if (!results) return [];

    const segments = [];
    let lastTime = 0;

    results.processes.forEach((p, index) => {
      // Idle time between last process and this one
      if (p.startTime > lastTime) {
        segments.push({
          key: `idle-${lastTime}-${index}`,
          label: "Idle",
          start: lastTime,
          end: p.startTime,
          isIdle: true,
        });
      }

      segments.push({
        key: `p-${p.id}-${index}`,
        label: `P${p.id}`,
        start: p.startTime,
        end: p.endTime,
        isIdle: false,
      });

      lastTime = p.endTime;
    });

    return segments;
  }, [results]);

  return (
    <section className="relative px-6 py-24 md:px-12 lg:px-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00d9ff]/15 rounded-full blur-3xl" />
        <div className="absolute bottom-1/2 left-1/4 w-96 h-96 bg-[#ff6b35]/15 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl space-y-12">
        {/* Header */}
        <motion.div
          className="text-center space-y-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-[#4b2e83]/30 bg-[#4b2e83]/5 px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#4b2e83] opacity-75 animate-pulse" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4b2e83]" />
            </span>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4b2e83]">Algorithm</p>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-[#d8b4fe]">
            FCFS <span className="bg-gradient-to-r from-[#d8b4fe] to-[#4b2e83] text-transparent bg-clip-text">Scheduler</span>
          </h1>

          <p className="text-lg text-[#94a3b8] max-w-2xl mx-auto">
           An FCFS CPU scheduling simulation tool that lets you input process information and visualize how each process is executed based on its arrival time.          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Input Section */}
          <motion.div
            className="rounded-2xl border border-[#1e3a5f] bg-[#0f172a]/50 backdrop-blur p-8 space-y-6"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="text-2xl font-bold text-[#f0f2f5]">Process Input</h2>

            <div className="space-y-4">
              {processes.map((process, index) => (
                <motion.div
                  key={process.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-lg border border-[#1e3a5f] bg-[#0f172a] p-4 space-y-3"
                >
                  <h3 className="text-sm font-bold text-[#D8BFD8]">
                    Process {process.id}
                  </h3>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#94a3b8] mb-2">
                        Arrival Time
                      </label>
                      <input
                        type="number"
                        value={process.arrivalTime}
                        onChange={(e) =>
                          handleInputChange(
                            process.id,
                            "arrivalTime",
                            e.target.value
                          )
                        }
                        className="w-full rounded-lg border border-[#1e3a5f] bg-[#0a0e27] px-3 py-2 text-[#f0f2f5] focus:border-[#00d9ff] focus:outline-none"
                        min="0"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#94a3b8] mb-2">
                        Burst Time
                      </label>
                      <input
                        type="number"
                        value={process.burstTime}
                        onChange={(e) =>
                          handleInputChange(process.id, "burstTime", e.target.value)
                        }
                        className="w-full rounded-lg border border-[#1e3a5f] bg-[#0a0e27] px-3 py-2 text-[#f0f2f5] focus:border-[#00d9ff] focus:outline-none"
                        min="1"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 pt-4">
             <motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  onClick={calculateFCFS}
  disabled={executing}
  className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-[#d8b4fe] bg-[#f3e8ff] px-6 py-3 text-sm font-bold text-[#4b2e83] shadow-lg shadow-purple-300/40 transition-all hover:bg-[#e9d5ff] hover:shadow-xl hover:shadow-purple-300/60 disabled:opacity-50"
>
  <FiPlay className="w-5 h-5" />
  {executing ? "Calculating..." : "Run FCFS"}
</motion.button>


              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={addProcess}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-[#22c55e] bg-[#22c55e]/10 px-6 py-3 text-sm font-bold text-[#C8A2C8] transition-all hover:bg-[#E6E6FA]/20"
              >
                + Add Process
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={reset}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-[#ff6b35] bg-[#ff6b35]/10 px-6 py-3 text-sm font-bold text-[#E6E6FA] transition-all hover:bg-[#E6E6FA]/20"
              >
                <MdRefresh className="w-5 h-5" />
                Reset
              </motion.button>
            </div>
          </motion.div>

          {/* Results Section */}
          <motion.div
            className="rounded-2xl border border-[#D8BFD8] bg-[#0f172a]/50 backdrop-blur p-8 space-y-6"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-[#f0f2f5]">Results</h2>

            {results ? (
              <div className="space-y-6">
                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-lg border border-[#C8A2C8]/30 bg-[#C8A2C8]/5 p-4 text-center"
                  >
                    <p className="text-xs font-semibold text-[#94a3b8] mb-1">
                      Avg Wait
                    </p>
                    <p className="text-2xl font-bold text-[#C8A2C8]">
                      {results.avgWaitTime}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="rounded-lg border border-[#C8A2C8]/30 bg-[#C8A2C8]/5 p-4 text-center"
                  >
                    <p className="text-xs font-semibold text-[#94a3b8] mb-1">
                      Avg Turnaround
                    </p>
                    <p className="text-2xl font-bold text-[#C8A2C8]">
                      {results.avgTurnAroundTime}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="rounded-lg border border-[#cbd5e1]/30 bg-[#cbd5e1]/5 p-4 text-center"
                  >
                    <p className="text-xs font-semibold text-[#94a3b8] mb-1">
                      Total Time
                    </p>
                    <p className="text-2xl font-bold text-[#C8A2C8]">
                      {results.totalTime}
                    </p>
                  </motion.div>
                </div>

                {/* Process Details */}
                <div className="space-y-2">
                  {results.processes.map((process, index) => (
                    <motion.div
                      key={process.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="rounded-lg border border-[#1e3a5f] bg-[#0f172a] p-3"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-[#C8A2C8]">P{process.id}</span>
                        <span className="text-xs text-[#94a3b8]">
                          [{process.startTime} - {process.endTime}]
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs text-[#EBDFFF]">
                        <div>Wait: <span className="text-[#C8A2C8]">{process.waitTime}</span></div>
                        <div>TAT: <span className="text-[#C8A2C8]">{process.turnAroundTime}</span></div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-center py-12">
                <p className="text-[#94a3b8]">
                  Configure processes and click "Run FCFS" to see results
                </p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Gantt Chart + Process Breakdown */}
        {results && (
          <div className="space-y-8">
            {/* Gantt-like projection cards */}
            <motion.div
              className="rounded-3xl border border-[#1e293b] bg-gradient-to-b from-[#020617] to-[#020617]/60 backdrop-blur p-8 space-y-6"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#64748b] uppercase">
                  Timeline
                </p>
                <h2 className="text-2xl font-bold text-[#f8fafc]">
                  Gantt Chart
                </h2>
              </div>

              <div className="rounded-3xl border border-dashed border-[#1e293b] bg-[#020617]/40 px-6 py-8 overflow-x-auto">
                <div className="flex items-start justify-center gap-8 min-w-max">
                  {results.processes.map((process, index) => (
                    <motion.div
  key={process.id}
  initial={{ opacity: 0, y: 16 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: index * 0.08 }}
  className="flex flex-col items-center gap-3"
>
  <div className="min-w-[140px] rounded-full bg-purple-300/10 border border-purple-300 px-10 py-3 text-center shadow-sm shadow-purple-300/30">
    <span className="text-sm font-semibold text-purple-400">
      P{process.id}
    </span>
  </div>

  <div className="rounded-full bg-purple-100 text-purple-900 text-xs font-medium px-5 py-1 shadow-sm">
    {process.startTime} → {process.endTime}
  </div>
</motion.div>

                  ))}
                </div>
              </div>
            </motion.div>

            {/* Process Breakdown table */}
            <motion.div
              className="rounded-3xl border border-[#1e293b] bg-gradient-to-b from-[#020617] to-[#020617]/60 backdrop-blur p-8 space-y-6"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#64748b] uppercase">
                Results
                </p>
                <h2 className="text-2xl font-bold text-[#f8fafc]">
                  Process Completed tasks
                </h2>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-[#B399D4]/80 bg-[#F3E8FF]/40">
                <table className="min-w-full text-sm">
                  <thead className="bg-[#f3e8ff]/80">
                    <tr className="text-left text-[#64748b] uppercase text-xs tracking-[0.18em]">
                      <th className="px-6 py-4 font-medium">Process</th>
                      <th className="px-6 py-4 font-medium">AT</th>
                      <th className="px-6 py-4 font-medium">BT</th>
                      <th className="px-6 py-4 font-medium">CT</th>
                      <th className="px-6 py-4 font-medium">TAT</th>
                      <th className="px-6 py-4 font-medium">WT</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.processes.map((p, index) => (
                      <tr
                        key={p.id}
                        className={`border-t border-[#B399D4]/70 ${
                          index % 2 === 1 ? "bg-[#F3E8FF]/40" : ""
                        }`}
                      >
                        <td className="px-6 py-4 text-[#B399D4] font-medium">
                          P{p.id}
                        </td>
                        <td className="px-6 py-4 text-[#f3e8ff]">
                          {p.arrivalTime}
                        </td>
                        <td className="px-6 py-4 text-[#f3e8ff]">
                          {p.burstTime}
                        </td>
                        <td className="px-6 py-4 text-[#f3e8ff]">
                          {p.endTime}
                        </td>
                        <td className="px-6 py-4 text-[#f3e8ff]">
                          {p.turnAroundTime}
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-amber-400 font-semibold">
                            {p.waitTime}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
};

export default FCFS;
