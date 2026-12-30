# Home Thermometers Card

[![Release](https://img.shields.io/github/v/release/airox2001/home-thermometers-card)](https://github.com/airox2001/home-thermometers-card/releases)
[![License: MIT](https://img.shields.io/github/license/airox2001/home-thermometers-card)](LICENSE)

A Home Assistant card that shows **every room thermometer of the house in one place**, with the outdoor
temperature, the indoor average, the warmest and the coldest room, and warnings for comfort, humidity and
low batteries. It comes in **four styles**: futuristic, industrial, sport and retro.

![Home Thermometers Card in its four styles](images/styles.png)

*Italiano più sotto ⬇️*

## What it shows

- A **summary row** at the top:
  - the **outdoor** temperature and humidity (if you add an `outdoor` sensor)
  - the **indoor average**, with how many rooms are in the comfort range (for example *4/6 in comfort*)
  - the **warmest** and the **coldest** room, with their names
- One **tile per room**, with:
  - a thermometer drawn in the card's style (neon tube, brass dial, LED bar or mercury glass)
  - the temperature with one decimal
  - a chip that says **Cold**, **Ok** or **Warm**, compared with your comfort range (19–24 °C by default)
  - the **humidity**, with a **Humid** or **Dry** tag when it is outside 35–60 % (by default)
  - a small **battery** icon that turns red and blinks when the sensor's battery is low
- Tap a room tile (or the outdoor, warmest or coldest box) to open the usual Home Assistant details of that sensor
- Two tiles per row; three per row when the card is wide (about 520 px and more); one per row on very narrow screens

## The four styles

| `style` | Look |
|---|---|
| `futuristic` | Glowing neon tubes on a dark blue grid, cyan and violet corner brackets, a slow scanning light. The comfort range is marked in violet next to each tube |
| `industrial` | Riveted steel plates, brass dial gauges with a red needle and blue, green and red bands, amber display readouts. The divider turns into yellow and black hazard stripes when a room is out of comfort |
| `sport` | Carbon fibre and racing stripes, a 20-segment LED bar from 10 to 30 °C with the comfort range bracketed, and a humidity bar with the min and max marks |
| `retro` | Cream enamel, a mercury-glass thermometer with the comfort range shaded, and a small dial hygrometer (%RH) for rooms with humidity |

### futuristic

![futuristic style](images/futuristic.png)

### industrial

![industrial style](images/industrial.png)

### sport

![sport style](images/sport.png)

### retro

![retro style](images/retro.png)

*All the rooms and values in the screenshots are made up.*

## Installation

Search for **Home Thermometers Card** in HACS / Marketplace and install it:

- **Home Assistant Marketplace (2026.11 and newer):** Settings → Marketplace, search for *Home Thermometers Card* and install it.
- **HACS (2026.10 and older):** open HACS, search for *Home Thermometers Card* and download it.

**Manual:** copy `home-thermometers-card.js` to `/config/www/` and add the resource `/local/home-thermometers-card.js` (JavaScript module) in Settings → Dashboards → Resources.

## Configuration

The card is set up in YAML. In a dashboard: Add card → Manual, then paste:

```yaml
type: custom:home-thermometers-card
style: futuristic        # futuristic, industrial, sport, retro
lang: en                 # it (default) or en
rooms:
  - temperature: sensor.library_temperature
  - temperature: sensor.attic_temperature
```

If you pick the card from the card list instead, it starts with up to three of your temperature sensors already filled in.

### Card options

| Option | Default | Meaning |
|---|---|---|
| `rooms` | required | List of rooms, at least one. Keys of each room in the next table |
| `outdoor` | none | Outdoor sensor, shown first in the summary row. Keys: `temperature` (needed for the box to appear), `humidity`, `name` (default *Outdoor*, or *Esterno* in Italian). It is not counted in the indoor average |
| `style` | `futuristic` | `futuristic`, `industrial`, `sport` or `retro` |
| `lang` | `it` | Language of the labels: `it` or `en`. With `it` decimals are written with a comma (21,4) |
| `title` | *Home temperatures* (`en`) / *Temperature di casa* (`it`) | Title of the card. `title: ""` hides it |
| `temp_min` | `19` | Below this temperature (°C) a room is **Cold** |
| `temp_max` | `24` | Above this temperature (°C) a room is **Warm**. From `temp_min` to `temp_max` it is **Ok** |
| `humidity_min` | `35` | Below this humidity (%) the room is marked **Dry** |
| `humidity_max` | `60` | Above this humidity (%) the room is marked **Humid** |
| `battery_low` | `20` | A battery in % at or below this value is shown as low |

### Room options (inside `rooms`)

| Option | Default | Meaning |
|---|---|---|
| `temperature` | required | Temperature sensor of the room. Tapping the tile opens its details |
| `name` | the sensor's name | Name shown on the tile |
| `humidity` | none | Humidity sensor (%) of the room. Without it the tile shows only the temperature |
| `battery` | none | Battery of the room's thermometer: a sensor in %, a `binary_sensor` (on = low), or a sensor with a text state such as `high`, `medium`, `low` or `critical` |

### Full example

```yaml
type: custom:home-thermometers-card
style: industrial
lang: en
title: Home temperatures
temp_min: 19
temp_max: 24
humidity_min: 35
humidity_max: 60
battery_low: 20
outdoor:
  name: Garden
  temperature: sensor.garden_temperature
  humidity: sensor.garden_humidity
rooms:
  - name: Library
    temperature: sensor.library_temperature
    humidity: sensor.library_humidity
    battery: sensor.library_battery
  - name: Guest room
    temperature: sensor.guest_room_temperature
    humidity: sensor.guest_room_humidity
    battery: sensor.guest_room_battery
  - name: Attic
    temperature: sensor.attic_temperature
    humidity: sensor.attic_humidity
    battery: sensor.attic_battery
  - name: Workshop
    temperature: sensor.workshop_temperature
    battery: binary_sensor.workshop_battery_low
  - name: Music room
    temperature: sensor.music_room_temperature
    humidity: sensor.music_room_humidity
    battery: sensor.music_room_battery
  - name: Nursery
    temperature: sensor.nursery_temperature
    humidity: sensor.nursery_humidity
    battery: sensor.nursery_battery
```

## Good to know

- The card is made for sensors in **°C**. The thermometers go from 10 to 30 °C; colder or warmer values are shown in full as numbers, while the drawing stops at the end of the scale.
- A sensor that is unavailable shows **—** and is left out of the average, the warmest and the coldest room.
- If a room's `temperature` entity does not exist (a typo, a renamed sensor), that room says **Entity not found: `<id>`** (in Italian **Entità non trovata: `<id>`**) and recovers by itself when the entity appears.
- In the sections view the card takes the full width of the section.
- There is no visual editor: options are set in YAML.
- Works with [card-mod](https://github.com/thomasloven/lovelace-card-mod): your styles are kept when the card redraws.
- The tiles can also be reached with the keyboard (Tab, then Enter or Space opens the details).
- The fonts (Orbitron, Rajdhani and Righteous) are built into the card: it works offline, see [Fonts](#fonts).

---

## Italiano

Scheda per Home Assistant che mostra **tutti i termometri delle stanze di casa in un colpo d'occhio**,
in **quattro stili**: futuristico, industriale, sport e retrò.

**Cosa mostra**

- In alto: la temperatura **esterna** (con l'umidità), la **media di casa** con quante stanze sono nel comfort, la stanza **più calda** e la **più fredda**
- Una **casella per stanza** con il termometro disegnato nello stile scelto, la temperatura, l'etichetta **Freddo / Ok / Caldo** (comfort 19–24 °C se non lo cambi), l'**umidità** con **Umido / Secco** fuori da 35–60 %, e la **batteria** del sensore, che diventa rossa e lampeggia quando è scarica
- Toccando una casella si aprono i dettagli del sensore in Home Assistant

**Installazione:** cerca **Home Thermometers Card** in HACS / Marketplace e installala (Impostazioni → Marketplace da Home Assistant 2026.11; con HACS, nelle versioni precedenti, apri HACS e cercala).
Se l'entità `temperature` di una stanza non esiste, quella stanza scrive «Entità non trovata: `<id>`» e si riprende da sola quando l'entità compare.

**Configurazione:** nella dashboard Aggiungi scheda → Manuale, poi incolla:

```yaml
type: custom:home-thermometers-card
style: retro             # futuristic, industrial, sport, retro
outdoor:
  temperature: sensor.giardino_temperatura
rooms:
  - name: Biblioteca
    temperature: sensor.biblioteca_temperatura
    humidity: sensor.biblioteca_umidita
    battery: sensor.biblioteca_batteria
  - name: Soffitta
    temperature: sensor.soffitta_temperatura
```

Le scritte sono in italiano; con `lang: en` diventano in inglese. Le soglie si cambiano con
`temp_min`, `temp_max`, `humidity_min`, `humidity_max` e `battery_low` (tabella più sopra).

## Fonts

The card works fully offline: it makes no request to Google Fonts or any other server.
The Orbitron, Rajdhani and Righteous fonts (latin subset) are embedded in `home-thermometers-card.js`. They are licensed under the SIL Open Font License 1.1, see [OFL.txt](OFL.txt).

## License

MIT (code), see [LICENSE](LICENSE). The embedded fonts: SIL Open Font License 1.1, see [OFL.txt](OFL.txt).
