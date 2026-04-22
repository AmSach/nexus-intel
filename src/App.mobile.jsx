/**
 * NEXUS Mobile App — Optimized for phones/tablets
 * Same features, mobile-first layout with bottom nav + touch controls
 * 
 * Features preserved from desktop:
 * - Live Feed + sidebar with Signals/Alerts/Telegram/Markets
 * - 3D Globe IntelMap with all layers
 * - Finance panel
 * - GDELT search
 * - Intel Board
 * - Health Check
 * - View Mode (theater display)
 * - All hooks: Telegram, Kalshi, Polymarket, FIRMS, ACLED, Pattern of Life, etc.
 * 
 * Changes for mobile:
 * - Sidebar → bottom tab bar (9 tabs)
 * - Multi-column ViewMode → single column accordion
 * - Large ticker strip → collapsible sections
 * - Touch-optimized controls
 * - Performance-optimized for small screens
 */

import React, { Suspense } from 'react'
import { useStore } from './store'
import { useNewsFeed } from './hooks/useNewsFeed'
import TopBar from './components/shared/TopBar'
import LiveFeed from './components/feed/LiveFeed'
import LiveFeedSidebar from './components/feed/LiveFeedSidebar'
import Situations from './components/feed/Situations'
import IntelBoard from './components/board/IntelBoard'
import IntelMap from './components/map/IntelMap'
import FinancePanel from './components/finance/FinancePanel'
import { SavedPanel, SettingsPanel } from './components/panels'
import GDELTSearch from './components/feed/GDELTSearch'
import ViewMode from './components/ViewMode'
import HealthCheck from './components/HealthCheck'
import CIIDashboard from './components/feed/CIIDashboard'
import NEXUSPredict from './components/NEXUSPredict'
import MobileNav from './components/shared/MobileNav'

class ErrBound extends React.Component {
  constructor(p) { super(p); this.state = { err: null } }
  static getDerivedStateFromError(e) { return { err: e } }
  render() {
    if (this.state.err) return (
      <div style={{
        padding:'20px', color:'var(--t3)', fontSize:'12px',
        display:'flex', flexDirection:'column', alignItems:'center',
        justifyContent:'center', height:'100%', gap:'10px', textAlign:'center'
      }}>
        <div>⚠ {this.state.err?.message?.slice(0,80)}</div>
        <button
          onClick={() => this.setState({ err: null })}
          style={{
            fontSize:'11px', padding:'6px 14px', background:'var(--surface)',
            border:'1px solid var(--border)', borderRadius:'4px',
            color:'var(--t2)', cursor:'pointer'
          }}
        >Retry</button>
      </div>
    )
    return this.props.children
  }
}

export default function AppMobile() {
  const { tab, setTab } = useStore()
  const { articles, loading, synced, refetch, translating, translateCount } = useNewsFeed()

  const renderContent = () => {
    switch (tab) {
      case 'feed':
        return (
          <div style={{ display:'flex', flexDirection:'column', height:'100%', overflow:'hidden' }}>
            <div style={{ flex:1, overflowY:'auto', minHeight:0 }}>
              <ErrBound><LiveFeed articles={articles} loading={loading} /></ErrBound>
            </div>
            <div style={{ height:'200px', flexShrink:0, borderTop:'1px solid var(--border)', overflow:'hidden' }}>
              <ErrBound><LiveFeedSidebar articles={articles} /></ErrBound>
            </div>
          </div>
        )
      case 'situations':
        return (
          <div style={{ display:'flex', flexDirection:'column', height:'100%', overflow:'hidden' }}>
            <div style={{ flex:1, overflowY:'auto', minHeight:0 }}>
              <ErrBound><Situations articles={articles} /></ErrBound>
            </div>
            <div style={{ height:'180px', flexShrink:0, borderTop:'1px solid var(--border)', overflow:'hidden' }}>
              <ErrBound><CIIDashboard articles={articles} /></ErrBound>
            </div>
          </div>
        )
      case 'board':
        return <ErrBound><IntelBoard /></ErrBound>
      case 'map':
        return <ErrBound><IntelMap articles={articles} /></ErrBound>
      case 'finnews':
        return <ErrBound><FinancePanel /></ErrBound>
      case 'search':
        return <ErrBound><GDELTSearch /></ErrBound>
      case 'view':
        return <ErrBound><ViewMode articles={articles} /></ErrBound>
      case 'saved':
        return <ErrBound><SavedPanel /></ErrBound>
      case 'settings':
        return <ErrBound><SettingsPanel /></ErrBound>
      case 'health':
        return <ErrBound><HealthCheck /></ErrBound>
      case 'vox':
        return <ErrBound><NEXUSPredict /></ErrBound>
      default:
        return <ErrBound><LiveFeed articles={articles} loading={loading} /></ErrBound>
    }
  }

  return (
    <div style={{
      display:'flex', flexDirection:'column',
      height:'100vh', overflow:'hidden',
      background:'var(--void)'
    }}>
      {/* Top Bar */}
      <TopBar
        loading={loading}
        synced={synced}
        liveCount={articles.length}
        onRefresh={refetch}
        translating={translating}
        translateCount={translateCount}
        compact
      />

      {/* Main Content */}
      <main style={{ flex:1, overflow:'hidden', minHeight:0 }}>
        <Suspense fallback={
          <div style={{
            display:'flex', alignItems:'center', justifyContent:'center',
            height:'100%', color:'var(--t4)'
          }}>Loading…</div>
        }>
          {renderContent()}
        </Suspense>
      </main>

      {/* Bottom Mobile Nav */}
      <MobileNav />
    </div>
  )
}
