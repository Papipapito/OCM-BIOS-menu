# OCM BIOS menu

*[Español: LEEME.md](LEEME.md)*

A card BIOS (`OCM-BIOS.DAT`) for machines running **OCM-PLD 3.4 or later** (1chipMSX, MSXBOOK,
OneChipBook, Zemmix Neo and the like) with an **SD menu** that runs before the system boots:

- A card browser that launches **ROM** and **DSK** files, with long file names, folders and FAT16.
- **ZIP files**: a `.ZIP` opens like a folder. Its ROMs are inflated straight into the internal
  megaram, and its **DSK** images can be launched too (through a work file on the card).
- **Multi-disk games**: the `.dsk` files of one game are mounted together, and you swap disks with
  keys 1-9.
- **File-Hunter** (**F** key): search and download games over WiFi, with the ESP8266.
- Fast loading: a 128 KB ROM loads in about 1.5 s.

| | |
|---|---|
| ![The card browser](img/en-1-browser.png) | ![Inside a ZIP file](img/en-2-zip.png) |
| ![The launch screen](img/en-3-launch.png) | ![The help screen](img/en-4-help.png) |

*The card browser, the inside of a ZIP, the launch screen of a multi-disk game and the help
(captured in openMSX with the v1.3 `.DAT`, on a test card with made-up file names).*

## Two ways to get it

- **Patch your own `OCM-BIOS.DAT`** on the web page:
  **<https://papipapito.github.io/OCM-BIOS-menu/>**. Drop your file on it and download it with the
  menu added. Your boot logo, keyboard layout and disk kernel (Nextor or MSX-DOS 2) stay as they
  are. See [the web patcher](#the-web-patcher) below.
- **Download a ready-made `OCM-BIOS.DAT`** from this repository: see the next two sections.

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
them when you choose Nextor 3).

v1.0 carried Nextor 3.0 beta 2 with a custom driver; v1.1 only changed that 128 KB block, and v1.2
adds the `.DAT` files with the menu in English (the Spanish ones are the same as in v1.1).
v1.3 only changes the menu: a clearer screen, disks inside ZIP files, multi-disk games, the ZIP
filter, and inflating that is about twice as fast.

## The web patcher

<https://papipapito.github.io/OCM-BIOS-menu/> adds the menu to the `OCM-BIOS.DAT` you already use.
It runs in your browser: the file is not sent anywhere.

- **What it changes:** the MSX-MUSIC block (where the menu lives) and, if your `.DAT` carries the
  ESP8266 WiFi BIOS, a free gap in the Option-ROM for File-Hunter. Nothing else: the boot logo, the
  main BIOS and keyboard, the disk kernel, the Extra-ROM and the Kanji stay byte for byte.
- **What you lose:** `CALL MUSIC` in BASIC, as in the `.DAT` files here. The page cannot remove the
  menu: **keep your original file**.
- **Which files it accepts:** the MSX2+ BIOS for OCM-PLD 3.4 or later built from KdL's OCM-SDBIOS
  Pack (3.8.1 and 3.8.5 checked: 168 of the pack's ready-made BIOS, with any of its keyboards,
  with or without WiFi). It refuses turboR, C-BIOS and the BIOS for OCM-PLD 3.0–3.3, and says why.
- **Without the ESP8266 BIOS** in the `.DAT`, the menu works but File-Hunter (the F key) does not.
- **With the MegaSD kernel (MSX-DOS 2) instead of Nextor**, `.DSK` files cannot be started from
  the menu, which mounts them with Nextor.
- A `.DAT` that already has the menu can be dropped again to change the language or the mode.
  If it has the menu of an earlier version (v1.0 to v1.2), it comes out with the v1.3 one.
- **Tested:** the page gives byte for byte the same files as the ones published here, and it has
  been checked against every ready-made BIOS of both packs. **On real hardware** only the MSXBOOK
  combination has been tried (Nextor, WiFi, backslash keyboard); the other keyboards, the MegaSD
  kernel and the BIOS without WiFi are untested.

## Installation

1. Start from a card that already boots your machine (made with KdL's `sdcreate` or with
   [MSX SD Maker](https://github.com/Papipapito/SD_Maker)) and **keep a copy of its `OCM-BIOS.DAT`**.
2. Copy over it the `OCM-BIOS.DAT` you got from the web patcher, or the one in `en/manual/` or
   `en/automatic/` (or the ones in `es/`, with the menu in Spanish). It must sit in the root,
   with its 512 KB contiguous: on a freshly made card, replacing the file is enough.
3. Power off completely, or do the **long press on reset**: a normal reset does not reload the BIOS.

If something goes wrong: long-press reset and click once more during the initial blinking to boot
the BIOS in the flash; or put your copy back from the PC. Nothing is flashed.

## Usage

| Key | What it does |
|---|---|
| Cursors | Move (left/right: page) |
| RETURN | Open a folder or ZIP, or load the ROM/DSK; RETURN again to launch |
| BACKSPACE | Previous folder (or leave the ZIP) |
| R / D / Z / A | Show only ROM, only DSK, only ZIP, or everything (ZIP files show with every filter) |
| TAB | Change partition |
| M | On the launch screen: change the mapper |
| F | File-Hunter: search and download over WiFi |
| W | WiFi setup (the ESP8266 menu) |
| H | Help |
| ESC | Boot the system |
| 1-9 | With a multi-disk game already running: swap disks while the MSX reads (Nextor does it) |

- **Folders:** up to 112 entries per folder (folders, ROM, DSK and ZIP).
- **ZIP:** DEFLATE or stored entries, up to 2 MB. ROMs and DSKs are listed. The CRC is not
  checked: a damaged ZIP that inflates to the right size is not detected. Inflating cannot be
  cancelled; while it runs, the menu sets the CPU to 8 MHz and then puts it back as it was.
- **DSK inside a ZIP:** disks up to 720K. The disk is inflated and saved to a 720K work file,
  `ZIPDISK.DSK`, which is what Nextor mounts. The menu looks for it in the `TMP` folder and then in
  the root. It is always the same file: every disk you launch from a ZIP replaces the previous
  one, and whatever a game saves to it is lost when you launch another. In the simulator a full
  720K disk takes about 75 s at 3.58 MHz; on the machine, with the CPU at 8 MHz, less.
- **If there is no `ZIPDISK.DSK`, the menu creates it** the first time it is needed: in `TMP` if
  the folder exists, otherwise in the root. FAT16 only, and it needs 720K of contiguous free space
  and a free directory entry; if it cannot, it says so ("ZIPDISK.DSK missing in TMP") and copying a
  720K file with that name from the PC is enough. A 0-byte `ZIPDISK.DSK` is not usable and is not
  replaced. If the machine is switched off right while it is being created, lost clusters may be
  left behind, which `chkdsk` recovers.
- **Multi-disk:** loose `.dsk` files (not the ones inside a ZIP) in the same folder whose names
  differ only in one digit ("Game (Disk 1 of 3).dsk") are mounted together, up to 9. The one you
  pick boots, and you swap with keys 1-9 while the MSX reads the disk. If one of the others is
  fragmented, the one you picked is mounted alone.
- **Mappers:** the internal megaram does SCC, ASCII8 and ASCII16. Konami games without SCC are
  patched while loading so that they use the SCC registers; some may not work.
- **File-Hunter:** needs the ESP8266. Downloads go to the `FHUNT` folder of the card (FAT16).
  Without an ESP, a search takes a bit over a minute to report the error.
- **DSK:** mounted with Nextor's disk emulation. The image must not be fragmented.

## Status

- **Tested on an MSXBOOK:** with v1.0 (2026-12-13), browser, ESC to MSX-DOS, File-Hunter
  downloads, ZIP, launching games and fast loading. With v1.3 (2026-12-14), the new screen,
  launching a disk from inside a ZIP, the fast inflate and the creation of `ZIPDISK.DSK`.
- **Not tested on hardware:** swapping disks in multi-disk games, the ZIP filter, the English
  menu, the automatic version, and other OCM machines.
- Everything else is tested on an emulated Z80 with a simulated MegaSD, megaram and card,
  and in openMSX with the real BIOS. The creation of `ZIPDISK.DSK` was also run on cards formatted
  with `mkfs.fat` and with MSX SD Maker, then checked with `fsck.fat` and mounted in Linux.

## Credits and licences

See [LICENSES.md](LICENSES.md). In short: the menu is GPL-3.0 (it derives from the menu of
[jabadiagm's Goa'uld SD](https://github.com/jabadiagm/MSXgoauldSD_tn20k)); the card layer comes from
the OCM-MegaSDHC driver by KdL and Manuel Pazos; the ROMs in the `.DAT` come from KdL's OCM-SDBIOS
Pack and are distributed the way he does: **no commercial use**. MSX is a trademark of MSX
Licensing Corporation.
