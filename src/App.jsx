
import React, { useState } from 'react';
import { motion } from 'framer-motion';

import {
  ArrowUpRight,
  Eye,
  FileText,
  Users,
  TrendingUp,
  Plus,
  Sparkles,
  CalendarDays,
  Clock3
} from 'lucide-react';

import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import StatCard from './components/StatCard';
import AccountCard from './components/AccountCard';
import CreatePost from './components/CreatePost';
import PreviewModal from './components/PreviewModal';

export default function App() {

  const [dark, setDark] = useState(true);
  const [active, setActive] = useState('Overview');
  const [connected, setConnected] = useState([]);
  const [preview, setPreview] = useState(null);

  return (
    <div className={dark ? 'app dark' : 'app light'}>

      {/* Sidebar */}
      <Sidebar
        active={active}
        setActive={setActive}
      />

      <main className="main-area">

        {/* Top Navigation */}
        <Topbar
          dark={dark}
          setDark={setDark}
        />

        <div className="content">

          {/* Welcome Section */}
          <motion.div
            className="welcome-row"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >

            <div>
              <div className="eyebrow">
                <span />
                YOUR CONTENT COMMAND CENTER
              </div>

              <h1>
                Good afternoon, Hamza <span>✦</span>
              </h1>

              <p>
                Plan, create and publish content for all your social channels.
              </p>
            </div>

            <button
              className="primary-btn"
              onClick={() => setActive('Create post')}
            >
              <Plus size={17} />
              New post
            </button>

          </motion.div>

          {/* Dashboard Statistics */}
          <div className="stats-grid">

            <StatCard
              label="Total reach"
              value="24.8K"
              change="↗ 12.8% this month"
              icon={Eye}
            />

            <StatCard
              label="Posts published"
              value="38"
              change="↗ 8 this month"
              icon={FileText}
            />

            <StatCard
              label="Connected channels"
              value={String(connected.length)}
              change="Connect more channels"
              icon={Users}
            />

            <StatCard
              label="Engagement rate"
              value="6.4%"
              change="↗ 2.1% this month"
              icon={TrendingUp}
            />

          </div>

          {/* Main Dashboard */}
          <div className="dashboard-grid">

            <div className="left-column">

              {/* AI Post Generator */}
              <CreatePost
                connected={connected}
                onPreview={setPreview}
              />

              {/* Recent Activity */}
              <section className="panel recent-panel">

                <div className="panel-heading">

                  <div>
                    <h3>Recent activity</h3>
                    <p>Your latest content workflow</p>
                  </div>

                  <button
                    className="text-btn"
                    onClick={() => setActive('Planner')}
                  >
                    View planner
                    <ArrowUpRight size={15} />
                  </button>

                </div>

                <div className="activity-item">

                  <div className="activity-icon">
                    <Sparkles size={17} />
                  </div>

                  <div>
                    <b>AI content studio is ready</b>
                    <small>
                      Choose an industry and generate your first draft.
                    </small>
                  </div>

                  <span className="activity-time">
                    <Clock3 size={13} />
                    Just now
                  </span>

                </div>

                <div className="activity-item">

                  <div className="activity-icon calendar">
                    <CalendarDays size={17} />
                  </div>

                  <div>
                    <b>Plan your next week</b>
                    <small>
                      Build a consistent posting schedule across channels.
                    </small>
                  </div>

                  <span className="activity-time">
                    Get started
                  </span>

                </div>

              </section>

            </div>

            {/* Right Sidebar */}
            <div className="right-column">

              <AccountCard
                connected={connected}
                setConnected={setConnected}
              />

              <section className="tip-card">

                <div className="tip-orb">
                  <Sparkles size={22} />
                </div>

                <div className="tip-tag">
                  CONTENT TIP
                </div>

                <h3>
                  Consistency beats perfection.
                </h3>

                <p>
                  Try posting 3–4 times a week and keep your message
                  consistent across platforms.
                </p>

                <button onClick={() => setActive('Planner')}>
                  Explore planner
                  <ArrowUpRight size={15} />
                </button>

              </section>

            </div>

          </div>

          {/* Footer */}
          <footer>
            © 2026 SocialFlow Studio
            <span>Built to make your brand show up.</span>
          </footer>

        </div>

      </main>

      {/* FIX: Render PreviewModal only when preview has data */}
      {preview && (
        <PreviewModal
          data={preview}
          onClose={() => setPreview(null)}
        />
      )}

    </div>
  );
}
