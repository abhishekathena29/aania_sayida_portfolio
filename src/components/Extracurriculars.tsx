import type { ComponentType } from 'react'
import { extracurriculars } from '../data'
import { BaseballIcon, MunIcon, MusicIcon, TennisIcon } from './icons'

const ICONS: Record<string, ComponentType<{ size?: number; color?: string }>> = {
  mun: MunIcon,
  music: MusicIcon,
  tennis: TennisIcon,
  baseball: BaseballIcon,
}

export default function Extracurriculars() {
  return (
    <section className="extra" id="extracurriculars">
      <h2 className="section-title">Beyond the Classroom</h2>
      <div className="extra-grid">
        {extracurriculars.map((item) => {
          const Icon = ICONS[item.key]
          return (
            <div className="extra-card" key={item.key}>
              <Icon />
              <h3>{item.label}</h3>
              {item.period && <div className="extra-period">{item.period}</div>}
              <p>{item.detail}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
