export const films = [
  {
    id: 'cleanse',
    title: 'Facial cleansing',
    tag: 'In the studio',
    seconds: 12,
    desc: 'A practitioner works across the cheek with a handheld cleansing tool.',
  },
  {
    id: 'wand',
    title: 'Glass wand facial',
    tag: 'Close-up',
    seconds: 15,
    desc: 'A close-up of the glass tip as it moves along the cheek and jawline.',
  },
  {
    id: 'light',
    title: 'Red light session',
    tag: 'LED studio',
    seconds: 7,
    desc: 'A view beneath the curved light panel, with the client wearing protective eyewear.',
  },
]
export type Film = (typeof films)[number]
export const useFilm = () => useState<Film | null>('active-film', () => null)
export function filmTime(value: number) {
  const seconds = Math.floor(value)
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0')
}
