/**
 * MobileNav — Bottom tab bar for mobile NEXUS
 * Compact, touch-friendly, 9 tabs with icons + labels
 */
import React from 'react'
import { useStore } from '../../store'
import { Rss, AlertTriangle, Search, GitBranch, Map, DollarSign, Bookmark, Settings, Activity, Cpu } from 'lucide-react'

const TABS = [
  { id: 'feed',       label: 'Feed',      Icon: Rss          },
  { id: 'situations', label: 'Monitor',   Icon: AlertTriangle },
  { id: 'search',     label: 'Search',    Icon: Search       },
  { id: 'board',      label: 'Board',     Icon: GitBranch    },
  { id: 'map',        label: 'Map',       Icon: Map          },
  { id: 'finnews',    label: 'Finance',   Icon: DollarSign   },
  { id: 'vox',        label: 'VOX',       Icon: Cpu          },
  { id: 'saved',      label: 'Saved',     Icon: Bookmark     },
  { id: 'health',     label: 'Health',    Icon: Activity     },
  { id: 'settings',   label: 'Settings',  Icon: Settings     },
]

export default function MobileNav() {
  const { tab, setTab, saved } = useStore()

  return (
    <nav style={{
      display: 'flex',
      background: 'var(--base)',
      borderTop: '1px solid var(--border)',
      overflowX: 'auto',
      flexShrink: 0,
      height: '48px',
      scrollbarWidth: 'none',
    }}>
      {TABS.map(({ id, label, Icon }) => {
        const isActive = tab === id
        return (
          <button
            key={id}
            onClick={() => setTab(id)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2px',
              flex: '0 0 auto',
              minWidth: '52px',
              padding: '6px 4px',
              border: 'none',
              cursor: 'pointer',
              background: isActive ? 'rgba(45,212,191,0.08)' : 'transparent',
              color: isActive ? 'var(--accent)' : 'var(--t3)',
              borderTop: isActive ? '2px solid var(--accent)' : '2px solid transparent',
              transition: 'all 0.15s',
            }}
          >
            <Icon size={14} />
            <span style={{ fontSize: '8px', fontFamily: 'Inter, sans-serif', whiteSpace: 'nowrap' }}>
              {label}
            </span>
            {id === 'saved' && saved.length > 0 && (
              <span style={{
                position: 'absolute',
                top: '2px',
                right: '6px',
                fontSize: '7px',
                background: 'var(--accent)',
                color: '#000',
                borderRadius: '6px',
                padding: '0 3px',
                minWidth: '12px',
                textAlign: 'center',
              }}>{saved.length}</span>
            )
            }
          </button>
        )
      })}
    </nav>
  )
}