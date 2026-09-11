import { BaseballIcon, MunIcon, MusicIcon, TennisIcon } from './icons'

const EXTRAS = [
  {
    key: 'mun',
    label: 'Model United Nations (MUN)',
    period: 'MAY 2019 — PRESENT',
    detail: '"Best Delegate," Doon School Model United Nations (DSMUN), 2020.',
    color: '#3b82f6',
    icon: MunIcon,
  },
  {
    key: 'music',
    label: 'High School Band & Classical Piano',
    period: 'JUN 2016 — PRESENT',
    detail:
      'Member of High School Band. Grade 3 Classical Piano with Distinction from Trinity College London.',
    color: '#8b5cf6',
    icon: MusicIcon,
  },
  {
    key: 'tennis',
    label: 'Varsity Tennis',
    period: 'MAY 2019 — PRESENT',
    detail:
      'High School Varsity Tennis. Deitchman Sportsmanship Award 2020; Silver Medallist, MESAC Tennis 2020.',
    color: '#10b981',
    icon: TennisIcon,
  },
  {
    key: 'baseball',
    label: 'Junior Varsity Baseball',
    period: '2018 — 2020',
    detail:
      'Captain, High School JV Baseball Team. MESAC JV Baseball MVP 2018 & 2019; Bronze Medallist, MESAC 2018.',
    color: '#f59e0b',
    icon: BaseballIcon,
  },
]

export default function Extracurriculars() {
  return (
    <div className="column-card" data-column-id="extracurriculars">
      <div className="column-scroll-area no-scrollbar">
        {/* Sticky Frosted Header */}
        <header className="column-sticky-header">
          <div className="column-header-blur" />
          <div className="column-header-title font-mono">
            <span>Beyond the classroom</span>
          </div>
        </header>

        <div className="column-content space-y-4">
          <div className="extra-cards-grid">
            {EXTRAS.map((item) => {
              const Icon = item.icon
              return (
                <div className="extra-item-card" key={item.key}>
                  <div
                    className="extra-icon-box"
                    style={{
                      background: `${item.color}20`,
                      color: item.color,
                      borderColor: `${item.color}40`,
                    }}
                  >
                    <Icon size={20} color={item.color} />
                  </div>

                  <div className="extra-body">
                    <div className="extra-period font-mono">{item.period}</div>
                    <h3 className="extra-title">{item.label}</h3>
                    <p className="extra-detail">{item.detail}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

