# OCM BIOS menu

Una BIOS de tarjeta (`OCM-BIOS.DAT`) para las máquinas con firmware **OCM-PLD 3.4 o posterior**
(1chipMSX, MSXBOOK, OneChipBook, Zemmix Neo y parecidas) con un **menú de la SD** que sale antes de
que arranque el sistema:

- Navegador de la tarjeta para lanzar **ROM** y **DSK**, con nombres largos, carpetas y FAT16.
- **Ficheros ZIP**: un `.ZIP` se abre como una carpeta y sus ROM se descomprimen directas a la
  megaram interna.
- **File-Hunter** (tecla **F**): busca y descarga juegos por WiFi, con el ESP8266.
- Carga rápida: una ROM de 128 KB entra en ~1,5 s.

*English summary below.*

## Las dos versiones

| Carpeta | Cuándo sale el menú |
|---|---|
| [`manual/`](manual) | Solo si enciendes con la tecla **G** pulsada (o joystick 1 Izquierda + Disparo 1). Si no, la máquina arranca como siempre. |
| [`automatico/`](automatico) | En cada arranque. **ESC** sigue al MSX-DOS o al BASIC. |

Los dos ficheros son idénticos salvo un byte (`0x2C789`: 0 = manual, 1 = automático).

## Qué lleva este `OCM-BIOS.DAT`

Está montado con las ROM del [OCM-SDBIOS Pack v3.8.5 de KdL](https://gnogni.altervista.org/)
(02/12/2026):

- MSX2+ (la BIOS del FS-A1WSX), teclado con barra invertida.
- **Nextor 3.0.1** con el driver OCM-MegaSDHC 1.5, tal como lo trae el pack (`N3XTSD15.ROM`).
- BASIC'n turbo 2.1, el logo MSX de arranque y la BIOS WiFi del ESP8266 de Oduvaldo Pavan Junior.
- El menú va en el bloque del MSX-MUSIC (slot 0-2). **Se pierde el `CALL MUSIC` del BASIC**; los
  juegos con FM suenan igual, porque usan el chip directamente.

Como lleva el núcleo de **Nextor 3.0.1**, la tarjeta ha de tener sus ficheros de sistema
(`NEXTOR.SYS` y `COMMAND3.COM` de la 3.0.1: están en el `N3XTOR.ZIP` del pack 3.8.5, y los pone
MSX SD Maker al elegir Nextor 3). Si tu tarjeta es de Nextor 2.1 o quieres otro teclado u otro logo,
usa el parche (más abajo) sobre tu propio `OCM-BIOS.DAT`.

La v1.0 llevaba Nextor 3.0 beta 2 con un driver propio; la v1.1 solo cambia ese bloque de 128 KB.

## Instalación

1. Parte de una tarjeta que ya arranque tu máquina (hecha con el `sdcreate` de KdL o con
   [MSX SD Maker](https://github.com/Papipapito/SD_Maker)) y **guarda una copia de su `OCM-BIOS.DAT`**.
2. Copia encima el `OCM-BIOS.DAT` de `manual/` o de `automatico/`. Ha de quedar en la raíz, y los
   512 KB seguidos: en una tarjeta recién hecha basta con sustituir el fichero.
3. Apaga del todo, o haz la **pulsación larga del reset**: un reset normal no recarga la BIOS.

Si algo va mal: pulsación larga del reset y un clic más durante el parpadeo inicial arranca la BIOS
de la flash; o vuelve a poner tu copia desde el PC. No se flashea nada.

## Uso

| Tecla | Qué hace |
|---|---|
| Cursores | Moverse (izquierda/derecha: página) |
| RETURN | Abrir carpeta o ZIP, o cargar la ROM/DSK; otra vez RETURN para lanzar |
| BACKSPACE | Carpeta anterior (o salir del ZIP) |
| R / D / A | Ver solo ROM, solo DSK o todo |
| TAB | Cambiar de partición |
| M | En la pantalla de lanzar: cambiar el mapper |
| F | File-Hunter: buscar y descargar por WiFi |
| W | Configurar el WiFi (el menú del ESP8266) |
| H | Ayuda |
| ESC | Arrancar el sistema |

- **Carpetas:** hasta 112 entradas por carpeta (carpetas, ROM, DSK y ZIP).
- **ZIP:** entradas con DEFLATE o sin comprimir, de hasta 2 MB. Solo se listan las ROM. No se
  comprueba el CRC. Una ROM de 128 KB tarda unos 13 s; no se puede cancelar.
- **Mappers:** la megaram interna hace SCC, ASCII8 y ASCII16. Los juegos Konami sin SCC se parchean
  al cargarlos para que usen los registros del SCC; alguno puede no ir.
- **File-Hunter:** necesita el ESP8266. Las descargas van a la carpeta `FHUNT` de la tarjeta (FAT16).
  Sin ESP, la búsqueda tarda algo más de un minuto en dar el error.
- **DSK:** se montan con la emulación de disco de Nextor. La imagen ha de estar sin fragmentar.

## Estado

- **Probado en un MSXBOOK** (13/12/2026, con la v1.0): navegador, ESC al MSX-DOS, descargas con
  File-Hunter, ZIP, lanzar juegos y la carga rápida.
- **Sin probar en el aparato:** la v1.1 (mismo menú, con el Nextor 3.0.1 del pack), lanzar un
  `.DSK`, la versión automática, y otras máquinas OCM.
- El resto está probado en un Z80 emulado con el MegaSD, la megaram y la tarjeta simulados
  (`tools/ocm_tb/banco_ocm.py`) y en openMSX con la BIOS real.

## El menú en tu propio `OCM-BIOS.DAT`

En [`parche/`](parche) está el menú solo, sin nada de las ROM de sistema (castellano e inglés):

```
python3 tools/ocm_parche.py dat parche/ocm_menu_es.ocmmenu TU.DAT OCM-BIOS.DAT          # manual
python3 tools/ocm_parche.py dat parche/ocm_menu_es.ocmmenu TU.DAT OCM-BIOS.DAT auto     # automático
```

Vale para un `.DAT` de MSX2+ para OCM-PLD 3.4 o posterior cuyo bloque MSX-MUSIC sea la
`MSX2PMUS.ROM` del pack. El File-Hunter solo entra si la Option-ROM es la BIOS del ESP8266 y tiene
libre el hueco de `6880h`.

## Compilar

Hace falta el OCM-SDBIOS Pack de KdL (de ahí sale la `MSX2PMUS.ROM` base), Git Bash y Python 3:

```
OCM_PACK="ruta/al/OCM-SDBIOS Pack" ./build.sh ocm ocm_en
```

Sale `out/bios_ocm.bin` (manual), `out/bios_ocm_auto.bin`, el trozo del File-Hunter para la
Option-ROM (`out/bios_ocm_fhopt.bin`) y los parches. `tools/patch_ocmbios.py` los mete en un `.DAT`.
El menú comparte fuente con el del MSXnano y el del
[Goa'uld SD](https://github.com/Papipapito/MSXgoauldSD_menu): aquí se compila con `OCM=1`.

- `src/menu_ocm.asm`: el arranque (manual o automático) y el directorio de módulos.
- `src/sd_megasd.asm`: la tarjeta por el MegaSD.
- `src/zip.asm`, `src/zip_core.asm`: los ZIP y DEFLATE.
- `src/overlay.asm`, `src/ovl_loader.asm`: File-Hunter y ZIP no caben a la vez en la RAM del menú y
  se cargan por turnos.
- `tools/ocm_tb/banco_ocm.py`: el banco de pruebas (en Linux o WSL, con `pip install z80`).

## Créditos y licencias

Ver [LICENCIAS.md](LICENCIAS.md). En corto: el menú es GPL-3.0 (deriva del menú del
[Goa'uld SD de jabadiagm](https://github.com/jabadiagm/MSXgoauldSD_tn20k)); la capa de la tarjeta
viene del driver OCM-MegaSDHC de KdL y Manuel Pazos; las ROM del `.DAT` son del OCM-SDBIOS Pack de
KdL y se reparten como él: **sin uso comercial**. MSX es una marca de MSX Licensing Corporation.

---

## English

A card BIOS (`OCM-BIOS.DAT`) for **OCM-PLD 3.4+** machines (1chipMSX, MSXBOOK, OneChipBook, Zemmix
Neo...) with an **SD menu** that runs before the system boots: ROM/DSK browser with long file names,
**ZIP files** opened as folders (ROMs are inflated straight into the internal megaram),
**File-Hunter** downloads over WiFi (ESP8266) and fast loading.

- [`manual/`](manual): the menu opens only when you power on holding **G** (or joystick 1
  Left + Fire). [`automatico/`](automatico): it opens at every boot; **ESC** continues to MSX-DOS.
- Built from KdL's OCM-SDBIOS Pack v3.8.5: MSX2+ (FS-A1WSX BIOS, backslash keyboard),
  **Nextor 3.0.1** with the OCM-MegaSDHC 1.5 driver, BASIC'n turbo 2.1 and the ESP8266 WiFi BIOS.
  The card needs the Nextor 3.0.1 system files (`NEXTOR.SYS`, `COMMAND3.COM`). `CALL MUSIC` is lost
  (FM games are not affected).
- Install: keep a copy of your `OCM-BIOS.DAT`, replace it in the root of the card, then power-cycle
  or long-press reset. Nothing is flashed.
- To add the menu to your own `OCM-BIOS.DAT` (other keyboard, logo or Nextor 2.1):
  `python3 tools/ocm_parche.py dat parche/ocm_menu_en.ocmmenu YOUR.DAT OCM-BIOS.DAT [auto]`.
- The menu was tested on an MSXBOOK with v1.0 (Nextor 3.0 beta 2). v1.1 (Nextor 3.0.1 from the
  pack), launching `.DSK` images, the automatic variant and other OCM machines are untested on
  hardware.
- Non-commercial use only; see [LICENCIAS.md](LICENCIAS.md).
