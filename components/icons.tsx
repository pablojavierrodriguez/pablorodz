import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number
}

const baseProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.25,
  strokeLinecap: 'square' as const,
  strokeLinejoin: 'miter' as const,
  'aria-hidden': true,
}

export function MenuIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M2 4h12M2 8h12M2 12h12" />
    </svg>
  )
}

export function CloseIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
    </svg>
  )
}

export function SearchIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.5 10.5L14 14" />
    </svg>
  )
}

export function ClockIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <circle cx="8" cy="8" r="6" />
      <path d="M8 4.5V8l2.5 1.5" />
    </svg>
  )
}

export function ChevronUpIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M3.5 10L8 5.5L12.5 10" />
    </svg>
  )
}

export function ChevronDownIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M3.5 6L8 10.5L12.5 6" />
    </svg>
  )
}

export function ArrowRightIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M2.5 8H13.5" />
      <path d="M9.5 4L13.5 8L9.5 12" />
    </svg>
  )
}

export function ArrowUpRightIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M4.5 11.5L11.5 4.5" />
      <path d="M6 4.5H11.5V10" />
    </svg>
  )
}

export function DownloadIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M8 2.5V10.5" />
      <path d="M4.5 7.5L8 11L11.5 7.5" />
      <path d="M2.5 13.5H13.5" />
    </svg>
  )
}

export function MailIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <rect x="2" y="3.5" width="12" height="9" />
      <path d="M2 4.5L8 9L14 4.5" />
    </svg>
  )
}

export function CopyIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <rect x="5.5" y="5.5" width="8" height="8" />
      <path d="M3.5 10.5H2.5V2.5H10.5V3.5" />
    </svg>
  )
}

export function CheckIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M3 8.5L6.5 12L13 4.5" />
    </svg>
  )
}

export function GitHubIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  )
}

export function LinkedInIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

export function ScanIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <path d="M2.5 5.5V2.5H5.5" />
      <path d="M10.5 2.5H13.5V5.5" />
      <path d="M13.5 10.5V13.5H10.5" />
      <path d="M5.5 13.5H2.5V10.5" />
      <rect x="5.5" y="5.5" width="5" height="5" />
    </svg>
  )
}

export function TerminalIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...baseProps} {...props}>
      <rect x="2" y="3" width="12" height="10" />
      <path d="M4.5 6.5L7 8.5L4.5 10.5" />
      <path d="M8.5 10.5H11.5" />
    </svg>
  )
}
