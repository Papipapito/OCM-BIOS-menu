# OCM BIOS menu

*[Español: LEEME.md](LEEME.md)*

A card BIOS (`OCM-BIOS.DAT`) for machines running **OCM-PLD 3.4 or later** (1chipMSX, MSXBOOK,
OneChipBook, Zemmix Neo and the like) with an **SD menu** that runs before the system boots:

- A card browser that launches **ROM** and **DSK** files, with long file names, folders and FAT16.
- **ZIP files**: a `.ZIP` opens like a folder and its ROMs are inflated straight into the internal
  megaram.
- **File-Hunter** (**F** key): search and download games over WiFi, with the ESP8266.
- Fast loading: a 128 KB ROM loads in about 1.5 s.

## The versions

Each `OCM-BIOS.DAT` comes in two languages (the menu texts) and two modes:

| Mode | When the menu opens | English | Spanish |
|---|---|---|---|
| Manual | Only when you power on holding the **G** key (or joystick 1 Left + Fire). Otherwise the machine boots as usual. | [`en/manual/`](en/manual) | [`es/manual/`](es/manual) |
| Automatic | At every boot. **ESC** continues to MSX-DOS or BASIC. | [`en/automatic/`](en/automatic) | [`es/automatico/`](es/automatico) |

Manual and automatic are identical except for one byte (`0x2C789`: 0 = manual, 1 = automatic).
Between languages only the menu changes (the MSX-MUSIC block and the File-Hunter piece in the
Option-ROM).

## What is in this `OCM-BIOS.DAT`

It is built from the ROMs of [KdL's OCM-SDBIOS Pack v3.8.5](https://gnogni.altervista.org/)
(2026-12-02):

- MSX2+ (the FS-A1WSX BIOS), backslash keyboard.
- **Nextor 3.0.1** with the OCM-MegaSDHC 1.5 driver, as shipped in the pack (`N3XTSD15.ROM`).
- BASIC'n turbo 2.1, the MSX boot logo and Oduvaldo Pavan Junior's ESP8266 WiFi BIOS.
- The menu lives in the MSX-MUSIC block (slot 0-2). **`CALL MUSIC` is lost in BASIC**; FM games
  sound the same, because they drive the chip directly.

Because it carries the **Nextor 3.0.1** kernel, the card needs its system files (`NEXTOR.SYS` and
`COMMAND3.COM` 3.0.1: they are in the `N3XTOR.ZIP` of the 3.8.5 pack, and MSX SD Maker installs
them when you choose Nextor 3). If your card uses Nextor 2.1, or you want another keyboard or logo,
apply the patch (below) to your own `OCM-BIOS.DAT`.

v1.0 carried Nextor 3.0 beta 2 with a custom driver; v1.1 only changed that 128 KB block, and v1.2
adds the `.DAT` files with the menu in English (the Spanish ones are the same as in v1.1).

## Installation

1. Start from a card that already boots your machine (made with KdL's `sdcreate` or with
   [MSX SD Maker](https://github.com/Papipapito/SD_Maker)) and **keep a copy of its `OCM-BIOS.DAT`**.
2. Copy the `OCM-BIOS.DAT` from `en/manual/` or `en/automatic/` over it (or the ones in `es/`, with
   the menu in Spanish). It must sit in the root, with its 512 KB contiguous: on a freshly made
   card, replacing the file is enough.
3. Power off completely, or do the **long press on reset**: a normal reset does not reload the BIOS.

If something goes wrong: long-press reset and click once more during the initial blinking to boot
the BIOS in the flash; or put your copy back from the PC. Nothing is flashed.

## Usage

| Key | What it does |
|---|---|
| Cursors | Move (left/right: page) |
| RETURN | Open a folder or ZIP, or load the ROM/DSK; RETURN again to launch |
| BACKSPACE | Previous folder (or leave the ZIP) |
| R / D / A | Show only ROM, only DSK, or everything |
| TAB | Change partition |
| M | On the launch screen: change the mapper |
| F | File-Hunter: search and download over WiFi |
| W | WiFi setup (the ESP8266 menu) |
| H | Help |
| ESC | Boot the system |

- **Folders:** up to 112 entries per folder (folders, ROM, DSK and ZIP).
- **ZIP:** DEFLATE or stored entries, up to 2 MB. Only ROMs are listed. The CRC is not checked.
  A 128 KB ROM takes about 13 s; it cannot be cancelled.
- **Mappers:** the internal megaram does SCC, ASCII8 and ASCII16. Konami games without SCC are
  patched while loading so that they use the SCC registers; some may not work.
- **File-Hunter:** needs the ESP8266. Downloads go to the `FHUNT` folder of the card (FAT16).
  Without an ESP, a search takes a bit over a minute to report the error.
- **DSK:** mounted with Nextor's disk emulation. The image must not be fragmented.

## Status

- **Tested on an MSXBOOK** (2026-12-13, with v1.0, Spanish menu): browser, ESC to MSX-DOS,
  File-Hunter downloads, ZIP, launching games and fast loading.
- **Not tested on hardware:** the `.DAT` files with the pack's Nextor 3.0.1 (same menu), the
  English menu, launching a `.DSK`, the automatic version, and other OCM machines.
- Everything else is tested on an emulated Z80 with a simulated MegaSD, megaram and card
  (`tools/ocm_tb/banco_ocm.py`) and in openMSX with the real BIOS.

## The menu in your own `OCM-BIOS.DAT`

[`parche/`](parche) holds the menu alone, with nothing from the system ROMs (English and Spanish):

```
python3 tools/ocm_parche.py dat parche/ocm_menu_en.ocmmenu YOUR.DAT OCM-BIOS.DAT          # manual
python3 tools/ocm_parche.py dat parche/ocm_menu_en.ocmmenu YOUR.DAT OCM-BIOS.DAT auto     # automatic
```

It works on an MSX2+ `.DAT` for OCM-PLD 3.4 or later whose MSX-MUSIC block is the pack's
`MSX2PMUS.ROM`. File-Hunter only goes in if the Option-ROM is the ESP8266 BIOS and its gap at
`6880h` is free.

## Building

You need KdL's OCM-SDBIOS Pack (the base `MSX2PMUS.ROM` comes from it), Git Bash and Python 3:

```
OCM_PACK="path/to/OCM-SDBIOS Pack" ./build.sh ocm ocm_en
```

This produces `out/bios_ocm_en.bin` (manual), `out/bios_ocm_auto_en.bin`, the File-Hunter piece for
the Option-ROM (`out/bios_ocm_en_fhopt.bin`) and the patches; the files without `_en` are the
Spanish ones. `tools/patch_ocmbios.py` puts them into a `.DAT`. The menu shares its source with
the MSXnano one and the [Goa'uld SD](https://github.com/Papipapito/MSXgoauldSD_menu) one: here it
is built with `OCM=1`. Source comments are in Spanish.

- `src/menu_ocm.asm`: the boot code (manual or automatic) and the module directory.
- `src/sd_megasd.asm`: the card through the MegaSD.
- `src/zip.asm`, `src/zip_core.asm`: ZIP files and DEFLATE.
- `src/overlay.asm`, `src/ovl_loader.asm`: File-Hunter and ZIP do not fit together in the menu's
  RAM and are loaded in turns.
- `tools/ocm_tb/banco_ocm.py`: the test bench (on Linux or WSL, with `pip install z80`).

## Credits and licences

See [LICENSES.md](LICENSES.md). In short: the menu is GPL-3.0 (it derives from the menu of
[jabadiagm's Goa'uld SD](https://github.com/jabadiagm/MSXgoauldSD_tn20k)); the card layer comes from
the OCM-MegaSDHC driver by KdL and Manuel Pazos; the ROMs in the `.DAT` come from KdL's OCM-SDBIOS
Pack and are distributed the way he does: **no commercial use**. MSX is a trademark of MSX
Licensing Corporation.
