# Créditos y licencias

*[English: LICENSES.md](LICENSES.md)*

Este repositorio junta trabajo de varias personas. Todo se reparte **sin uso comercial**.

## El menú (`src/`, `tools/`, `parche/`)

- **Licencia:** GPL-3.0 ([LICENSE](LICENSE)).
- **Origen:** el menú de ajustes del
  [Goa'uld SD de jabadiagm](https://github.com/jabadiagm/MSXgoauldSD_tn20k) (GPL-3.0), ampliado con el
  navegador de la SD del MSXnano, el File-Hunter, los ZIP y el soporte del OCM.
- **`src/sd_megasd.asm`** (la tarjeta por el MegaSD): la capa SPI viene del *OCM-MegaSDHC disk driver
  for Nextor* de **KdL**, basado a su vez en el driver de la *MegaFlashROM SCC+ SD* de
  **Manuel Pazos**. KdL publica su fuente dentro del OCM-SDBIOS Pack, bajo la licencia de ese pack
  (ver abajo), que no permite el uso comercial.
- **`src/dzx0_standard.asm`:** descompresor ZX0 de Einar Saukas y Urusergi (BSD-3-Clause).
- **File-Hunter:** usa la API de [file-hunter.com](https://www.file-hunter.com/).
- **`bin/asmsx.exe`** (asMSX, GPL-3.0) y **`bin/zx0.exe`** (ZX0, BSD-3-Clause) van para poder compilar.

## Los `OCM-BIOS.DAT` (`es/`, `en/`)

Son BIOS de tarjeta montadas con las ROM del **OCM-SDBIOS Pack de KdL** (v3.8.5), que se reparten
con la licencia del pack: [licencias/OCM-SDBIOS-Pack-license.txt](licencias/OCM-SDBIOS-Pack-license.txt)
(ESE MSX-SYSTEM3, © 2006 Kazuhiro Tsujikawa / ESE Artists' factory y © 2006 MSX association). En
resumen: se puede redistribuir conservando el aviso, y **no se puede vender ni usar en un producto
o actividad comercial**. KdL añade que el contenido de su pack es solo para uso personal.

Dentro de cada `.DAT` hay además:

- **Nextor 3.0.1**, de Konamiman (Néstor Soriano), con el driver OCM-MegaSDHC 1.5 de KdL
  (`N3XTSD15.ROM`, tal como va en el pack).
- **ESP8266 TCP/IP UNAPI BIOS 1.2**, de Oduvaldo Pavan Junior (ducasp).
- **BASIC'n turbo 2.1** (X-BASIC) y las ROM de sistema del MSX2+ (FS-A1WSX), tal como van en el pack.
- El menú de este repositorio, en el bloque del MSX-MUSIC.

MSX es una marca de MSX Licensing Corporation. Las demás marcas son de sus dueños.

## Si eres autor de algo de lo que hay aquí

Si algo de esto no debería estar publicado así, abre una incidencia en el repositorio y se retira
o se corrige.
