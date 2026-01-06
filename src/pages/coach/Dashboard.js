import React from 'react';
import { FiUsers, FiCalendar, FiVideo, FiEdit3, FiBarChart2, FiClock, FiMessageCircle, FiTrendingUp, FiAlertCircle } from 'react-icons/fi';

const CoachDashboard = () => {
  // Mock static data - later replace with API/context fetches
  const teamStats = {
    squadSize: 24,
    attendanceToday: '92%',
    avgPerformanceTrend: '+7%',
    injuryRisk: 'Low',
    unreadMessages: 4,
    upcomingEventsCount: 6,
  };

  const upcomingEvents = [
    { type: 'Training', title: 'AI Tactical Possession + Finishing', date: '2026-01-07', time: '18:00', ai: true },
    { type: 'Match', title: 'vs FC Academy B - Youth League', date: '2026-01-10', time: '19:30' },
    { type: 'Training', title: 'Set Pieces & Defensive Shape', date: '2026-01-08', time: '17:00' },
  ];

  const recentPlayers = [
    { name: 'John Doe', position: 'FW', lastSession: 'Yesterday', trend: '↑ Improving', note: 'Great finishing' },
    { name: 'Alex Rivera', position: 'CM', lastSession: 'Today', trend: 'Stable', note: 'Monitor passing' },
    { name: 'Maria Silva', position: 'CB', lastSession: '2 days ago', trend: '↓ Needs focus', note: 'Aerial duels' },
  ];

  const quickInsights = [
    'Predicted team performance next month: +12% based on current load & form',
    '2 players showing fatigue patterns – consider rotation',
    'AI video tags ready for review: 14 key moments from last match',
  ];

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-10" style={{ background: 'linear-gradient(135deg, #000000 0%, #0a1a2f 50%, #1e0033 100%)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3 bg-gradient-to-r from-[#21547C] via-[#0020c8] to-[#902bd1] bg-clip-text text-transparent">
            Coach Overview
          </h1>
          <p className="text-xl text-gray-300">
            Welcome back • Quick snapshot of your team, upcoming priorities & AI-powered insights
          </p>
        </header>

        {/* Quick Stats Grid */}
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
          <div className="bg-gray-900/70 p-6 rounded-xl border border-[#21547C]/50 text-center">
            <h4 className="text-sm text-gray-400 mb-2">Squad Size</h4>
            <p className="text-3xl font-bold text-[#21547C]">{teamStats.squadSize}</p>
          </div>
          <div className="bg-gray-900/70 p-6 rounded-xl border border-[#0020c8]/50 text-center">
            <h4 className="text-sm text-gray-400 mb-2">Today's Attendance</h4>
            <p className="text-3xl font-bold text-green-400">{teamStats.attendanceToday}</p>
          </div>
          <div className="bg-gray-900/70 p-6 rounded-xl border border-[#902bd1]/50 text-center">
            <h4 className="text-sm text-gray-400 mb-2">Perf. Trend</h4>
            <p className="text-3xl font-bold text-[#0020c8]">{teamStats.avgPerformanceTrend}</p>
          </div>
          <div className="bg-gray-900/70 p-6 rounded-xl border border-yellow-600/50 text-center">
            <h4 className="text-sm text-gray-400 mb-2">Injury Risk</h4>
            <p className="text-3xl font-bold text-yellow-400">{teamStats.injuryRisk}</p>
          </div>
          <div className="bg-gray-900/70 p-6 rounded-xl border border-[#0020c8]/50 text-center">
            <h4 className="text-sm text-gray-400 mb-2">Unread Messages</h4>
            <p className="text-3xl font-bold text-orange-400">{teamStats.unreadMessages}</p>
          </div>
          <div className="bg-gray-900/70 p-6 rounded-xl border border-[#21547C]/50 text-center">
            <h4 className="text-sm text-gray-400 mb-2">Upcoming</h4>
            <p className="text-3xl font-bold text-[#902bd1]">{teamStats.upcomingEventsCount}</p>
          </div>
        </section>

        {/* Quick Actions / Feature Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-gradient-to-br from-[#21547C]/30 to-[#0020c8]/30 p-8 rounded-2xl border border-[#0020c8]/50 hover:border-[#0020c8] transition-all">
            <FiEdit3 size={40} className="text-[#0020c8] mb-4" />
            <h3 className="text-2xl font-bold mb-3">AI Training Session</h3>
            <p className="text-gray-300 mb-6">Generate or tweak sessions with AI suggestions</p>
            <button className="bg-[#0020c8] px-6 py-3 rounded-lg font-semibold hover:bg-[#0015a3] transition">
              Create Now
            </button>
          </div>

          <div className="bg-gradient-to-br from-[#0020c8]/30 to-[#902bd1]/30 p-8 rounded-2xl border border-[#902bd1]/50 hover:border-[#902bd1] transition-all">
            <FiVideo size={40} className="text-[#902bd1] mb-4" />
            <h3 className="text-2xl font-bold mb-3">Video Analysis</h3>
            <p className="text-gray-300 mb-6">Upload & get AI tags, patterns & highlights</p>
            <button className="bg-[#902bd1] px-6 py-3 rounded-lg font-semibold hover:bg-[#7a24b3] transition">
              Analyze Video
            </button>
          </div>

          <div className="bg-gradient-to-br from-[#21547C]/30 to-[#902bd1]/30 p-8 rounded-2xl border border-[#21547C]/50 hover:border-[#21547C] transition-all">
            <FiTrendingUp size={40} className="text-[#21547C] mb-4" />
            <h3 className="text-2xl font-bold mb-3">Predictive Insights</h3>
            <p className="text-gray-300 mb-6">Forecast form, fatigue & development</p>
            <button className="bg-[#21547C] px-6 py-3 rounded-lg font-semibold hover:bg-[#1a3f5e] transition">
              View Analytics
            </button>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <FiCalendar className="text-[#0020c8]" /> Upcoming Sessions & Matches
          </h2>
          <div className="space-y-4">
            {upcomingEvents.map((event, idx) => (
              <div key={idx} className="bg-gray-900/70 p-6 rounded-xl border border-gray-700 flex justify-between items-center">
                <div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${event.type === 'Training' ? 'bg-[#0020c8]/30 text-[#0020c8]' : 'bg-[#902bd1]/30 text-[#902bd1]'}`}>
                      {event.type}
                    </span>
                    {event.ai && <span className="px-3 py-1 rounded-full text-sm bg-purple-600/30 text-purple-300">AI Assisted</span>}
                  </div>
                  <h4 className="text-xl font-semibold mt-2">{event.title}</h4>
                  <p className="text-gray-400">{event.date} • {event.time}</p>
                </div>
                <button className="bg-gray-800 px-5 py-2 rounded-lg hover:bg-gray-700">Details</button>
              </div>
            ))}
          </div>
        </section>

        {/* Players Snapshot + Insights */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* My Players Quick View */}
          <section>
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <FiUsers className="text-[#21547C]" /> Key Players Snapshot
            </h2>
            <div className="bg-gray-900/70 rounded-xl overflow-hidden border border-gray-700">
              <table className="w-full text-left">
                <thead className="bg-gray-800">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Pos</th>
                    <th className="p-4">Last</th>
                    <th className="p-4">Trend</th>
                    <th className="p-4">Note</th>
                  </tr>
                </thead>
                <tbody>
                  {recentPlayers.map((p, idx) => (
                    <tr key={idx} className="border-t border-gray-800 hover:bg-gray-800/50">
                      <td className="p-4 font-medium">{p.name}</td>
                      <td className="p-4">{p.position}</td>
                      <td className="p-4 text-gray-400">{p.lastSession}</td>
                      <td className="p-4">
                        <span className={p.trend.startsWith('↑') ? 'text-green-400' : p.trend.startsWith('↓') ? 'text-red-400' : 'text-yellow-400'}>
                          {p.trend}
                        </span>
                      </td>
                      <td className="p-4 text-gray-300">{p.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* AI Insights / Alerts */}
          <section>
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <FiAlertCircle className="text-yellow-400" /> AI Insights & Alerts
            </h2>
            <div className="space-y-4">
              {quickInsights.map((insight, idx) => (
                <div key={idx} className="bg-gray-900/70 p-6 rounded-xl border border-yellow-600/30">
                  <p className="text-lg">{insight}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CoachDashboard;