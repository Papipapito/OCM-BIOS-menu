# Credits and licences

*[Español: LICENCIAS.md](LICENCIAS.md)*

This repository brings together the work of several people. Everything is distributed for
**non-commercial use** only.

## The menu (`src/`, `tools/`, `parche/`)

- **Licence:** GPL-3.0 ([LICENSE](LICENSE)).
- **Origin:** the settings menu of
  [jabadiagm's Goa'uld SD](https://github.com/jabadiagm/MSXgoauldSD_tn20k) (GPL-3.0), extended with
  the MSXnano SD browser, File-Hunter, ZIP files and OCM support.
- **`src/sd_megasd.asm`** (the card through the MegaSD): the SPI layer comes from **KdL**'s
  *OCM-MegaSDHC disk driver for Nextor*, itself based on **Manuel Pazos**'s *MegaFlashROM SCC+ SD*
  driver. KdL publishes its source inside the OCM-SDBIOS Pack, under that pack's licence (see
  below), which does not allow commercial use.
- **`src/dzx0_standard.asm`:** ZX0 decompressor by Einar Saukas and Urusergi (BSD-3-Clause).
- **File-Hunter:** uses the [file-hunter.com](https://www.file-hunter.com/) API.
- **`bin/asmsx.exe`** (asMSX, GPL-3.0) and **`bin/zx0.exe`** (ZX0, BSD-3-Clause) are included so
  that the menu can be built.

## The `OCM-BIOS.DAT` files (`es/`, `en/`)

They are card BIOS images built from the ROMs of **KdL's OCM-SDBIOS Pack** (v3.8.5), distributed
under the pack's licence: [licencias/OCM-SDBIOS-Pack-license.txt](licencias/OCM-SDBIOS-Pack-license.txt)
(ESE MSX-SYSTEM3, © 2006 Kazuhiro Tsujikawa / ESE Artists' factory and © 2006 MSX association). In
short: redistribution is allowed if the notice is kept, and **it may not be sold or used in a
commercial product or activity**. KdL adds that the contents of his pack are for personal use only.

Each `.DAT` also contains:

- **Nextor 3.0.1**, by Konamiman (Néstor Soriano), with KdL's OCM-MegaSDHC 1.5 driver
  (`N3XTSD15.ROM`, as shipped in the pack).
- **ESP8266 TCP/IP UNAPI BIOS 1.2**, by Oduvaldo Pavan Junior (ducasp).
- **BASIC'n turbo 2.1** (X-BASIC) and the MSX2+ system ROMs (FS-A1WSX), as shipped in the pack.
- The menu of this repository, in the MSX-MUSIC block.

MSX is a trademark of MSX Licensing Corporation. All other trademarks belong to their owners.

## If you are the author of something here

If any of this should not be published this way, open an issue in the repository and it will be
removed or corrected.
