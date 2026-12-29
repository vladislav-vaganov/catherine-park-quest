import catalog from './places.json' with { type: 'json' }
import { paths } from './paths.ts'

export type Place = {
  id: string
  title: string
  position: [number, number]
  mission: string
  hint: string
  story: string[]
  sources: string[]
}

export type Gate = {
  id: string
  name: string
  subtitle: string
  position: [number, number]
  riddle: string
  answer: string
  stopIds: string[]
  path: [number, number][]
}

// The chosen gate is both start and finish. Stop IDs only describe the intermediate visits.
export const gates: Gate[] = [
  {
    id: "lyceum", name: "Лицейская арка",
    subtitle: "Главный вход · Дворец и Старый сад",
    riddle: "Как называют фигуру, которую мастер высек из камня или отлил из бронзы?", answer: "СКУЛЬПТУРА",
    position: [59.7169133, 30.3975643], path: paths.lyceum,
    stopIds: ["garden", "palace", "agate", "cameron", "grotto", "hermitage", "fish", "mirror", "lower-bath", "upper-bath"],
  },
  {
    id: "kitchen", name: "Эрмитажная кухня",
    subtitle: "Садовая улица · Эрмитаж и Нижние пруды",
    riddle: "Как прозвали пруд, в котором павильон любуется своим отражением?", answer: "ЗЕРКАЛЬНЫЙ",
    position: [59.7145986, 30.4047411], path: paths.kitchen,
    stopIds: ["kitchen", "hermitage", "fish", "lower-bath", "upper-bath", "mirror", "grotto", "dam", "bridge", "iron"],
  },
  {
    id: "cadet", name: "Кадетские ворота",
    subtitle: "Парковая улица · Вокруг Большого пруда",
    riddle: "Как одним словом назвать поездку или поход, в котором открываешь новые места?", answer: "ПУТЕШЕСТВИЕ",
    position: [59.7105711, 30.4016069], path: paths.cadet,
    stopIds: ["admiralty", "pond", "turkish", "marble", "swans", "granite", "girl", "island", "cameron", "grotto", "dam"],
  },
  {
    id: "orlov", name: "Орловские ворота",
    subtitle: "У Башни-руины · Мосты и беседки",
    riddle: "Кто придумывает облик здания и рисует его план ещё до начала стройки?", answer: "АРХИТЕКТОР",
    position: [59.7093085, 30.3834001], path: paths.orlov,
    stopIds: ["orlov", "tower", "chinese", "kitchen-ruin", "concert", "red", "marble", "turkish", "pyramid", "gothic"],
  },
  {
    id: "triangle", name: "Треугольная площадь",
    subtitle: "У Вечернего зала · Террасы и каскады",
    riddle: "Кто сочиняет музыку, которую потом играет оркестр?", answer: "КОМПОЗИТОР",
    position: [59.7148172, 30.3910061], path: paths.triangle,
    stopIds: ["evening", "kitchen-ruin", "concert", "red", "swans", "girl", "island", "granite", "ramp", "private-garden"],
  },
]

export const places: Place[] = catalog as Place[]

const byId = new Map(places.map(place => [place.id, place]))

export function getRoute(gate: Gate): Place[] {
  return gate.stopIds.map(id => {
    const place = byId.get(id)
    if (!place) throw new Error(`Unknown stop ${id} in route ${gate.id}`)
    return place
  })
}
