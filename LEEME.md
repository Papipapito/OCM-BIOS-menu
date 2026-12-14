# OCM BIOS menu

*[English: README.md](README.md)*

Una BIOS de tarjeta (`OCM-BIOS.DAT`) para las máquinas con firmware **OCM-PLD 3.4 o posterior**
(1chipMSX, MSXBOOK, OneChipBook, Zemmix Neo y parecidas) con un **menú de la SD** que sale antes de
que arranque el sistema:

- Navegador de la tarjeta para lanzar **ROM** y **DSK**, con nombres largos, carpetas y FAT16.
- **Ficheros ZIP**: un `.ZIP` se abre como una carpeta. Sus ROM se descomprimen directas a la
  megaram interna y sus **DSK** se lanzan también (pasan por un fichero de trabajo de la tarjeta).
- **Juegos de varios discos**: los `.dsk` de un mismo juego se montan juntos y se cambia de disco
  con las teclas 1-9.
- **File-Hunter** (tecla **F**): busca y descarga juegos por WiFi, con el ESP8266.
- Carga rápida: una ROM de 128 KB entra en ~1,5 s.

| | |
|---|---|
| ![El navegador de la tarjeta](img/es-1-browser.png) | ![Dentro de un ZIP](img/es-2-zip.png) |
| ![La pantalla de lanzar](img/es-3-launch.png) | ![La ayuda](img/es-4-help.png) |

*El navegador de la tarjeta, el interior de un ZIP, la pantalla de lanzar un juego de varios discos
y la ayuda (capturas hechas en openMSX con el `.DAT` v1.3, sobre una tarjeta de prueba con nombres
inventados).*

## Dos formas de tenerlo

- **Parchear tu propio `OCM-BIOS.DAT`** en la página web:
  **<https://papipapito.github.io/OCM-BIOS-menu/>**. Arrastras tu fichero y lo descargas con el
  menú puesto. Tu logo de arranque, tu teclado y tu núcleo de disco (Nextor o MSX-DOS 2) se quedan
  como están. Mira [el parcheador web](#el-parcheador-web) más abajo.
- **Descargar un `OCM-BIOS.DAT` ya hecho** de este repositorio: las dos secciones siguientes.

## Las versiones

Cada `OCM-BIOS.DAT` está en dos idiomas (los textos del menú) y en dos modos:

| Modo | Cuándo sale el menú | Castellano | Inglés |
|---|---|---|---|
| Manual | Solo si enciendes con la tecla **G** pulsada (o joystick 1 Izquierda + Disparo 1). Si no, la máquina arranca como siempre. | [`es/manual/`](es/manual) | [`en/manual/`](en/manual) |
| Automático | En cada arranque. **ESC** sigue al MSX-DOS o al BASIC. | [`es/automatico/`](es/automatico) | [`en/automatic/`](en/automatic) |

Manual y automático son idénticos salvo un byte (`0x2C789`: 0 = manual, 1 = automático). Entre
idiomas solo cambia el menú (el bloque del MSX-MUSIC y el trozo del File-Hunter de la Option-ROM).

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
MSX SD Maker al elegir Nextor 3).

La v1.0 llevaba Nextor 3.0 beta 2 con un driver propio; la v1.1 solo cambió ese bloque de 128 KB, y
la v1.2 añade los `.DAT` con el menú en inglés (los de castellano son los mismos de la v1.1).
La v1.3 solo cambia el menú: una pantalla más clara, los discos de dentro de los ZIP, los juegos de
varios discos, el filtro de ZIP y una descompresión aproximadamente el doble de rápida.

## El parcheador web

<https://papipapito.github.io/OCM-BIOS-menu/> pone el menú en el `OCM-BIOS.DAT` que ya usas. Todo
se hace en tu navegador: el fichero no se envía a ningún sitio.

- **Qué cambia:** el bloque del MSX-MUSIC (donde va el menú) y, si tu `.DAT` lleva la BIOS WiFi del
  ESP8266, un hueco libre de la Option-ROM para el File-Hunter. Nada más: el logo de arranque, la
  BIOS principal y el teclado, el núcleo de disco, la Extra-ROM y los Kanji quedan byte a byte.
- **Qué se pierde:** el `CALL MUSIC` del BASIC, igual que en los `.DAT` de aquí. La página no sabe
  quitar el menú: **guarda tu fichero original**.
- **Qué ficheros admite:** la BIOS MSX2+ para OCM-PLD 3.4 o posterior hecha con el OCM-SDBIOS Pack
  de KdL (comprobados el 3.8.1 y el 3.8.5: 168 de las BIOS ya hechas del pack, con cualquiera de
  sus teclados, con WiFi o sin ella). Rechaza las de turboR, la C-BIOS y las BIOS para OCM-PLD 3.0–3.3,
  y dice por qué.
- **Sin la BIOS del ESP8266** en el `.DAT`, el menú funciona pero el File-Hunter (tecla F) no.
- **Con el núcleo MegaSD (MSX-DOS 2) en vez de Nextor**, los `.DSK` no arrancan desde el menú, que
  los monta con Nextor.
- Un `.DAT` que ya lleva el menú se puede volver a arrastrar para cambiarle el idioma o el modo.
  Si lleva el de una versión anterior (v1.0 a v1.2), sale con el de la v1.3.
- **Probado:** la página da byte a byte los mismos ficheros que los publicados aquí, y está
  comprobada con todas las BIOS ya hechas de los dos packs. **En máquina real** solo se ha probado
  la combinación del MSXBOOK (Nextor, WiFi, teclado con barra invertida); los otros teclados, el
  núcleo MegaSD y las BIOS sin WiFi están sin probar.

## Instalación

1. Parte de una tarjeta que ya arranque tu máquina (hecha con el `sdcreate` de KdL o con
   [MSX SD Maker](https://github.com/Papipapito/SD_Maker)) y **guarda una copia de su `OCM-BIOS.DAT`**.
2. Copia encima el `OCM-BIOS.DAT` que te ha dado el parcheador web, o el de `es/manual/` o
   `es/automatico/` (o los de `en/`, con el menú en inglés). Ha de quedar en la raíz, y los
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
| R / D / Z / A | Ver solo ROM, solo DSK, solo ZIP o todo (los ZIP salen con todos los filtros) |
| TAB | Cambiar de partición |
| M | En la pantalla de lanzar: cambiar el mapper |
| F | File-Hunter: buscar y descargar por WiFi |
| W | Configurar el WiFi (el menú del ESP8266) |
| H | Ayuda |
| ESC | Arrancar el sistema |
| 1-9 | Con un juego de varios discos ya en marcha: cambiar de disco mientras el MSX lee (lo hace Nextor) |

- **Carpetas:** hasta 112 entradas por carpeta (carpetas, ROM, DSK y ZIP).
- **ZIP:** entradas con DEFLATE o sin comprimir, de hasta 2 MB. Se listan las ROM y los DSK. No
  se comprueba el CRC: un ZIP dañado que dé el tamaño correcto no se detecta. La descompresión no se
  puede cancelar; mientras dura, el menú pone la CPU a 8 MHz y después la deja como estaba.
- **DSK dentro de un ZIP:** discos de hasta 720K. El disco se descomprime y se guarda en un fichero
  de trabajo de 720K, `ZIPDISK.DSK`, que es lo que monta Nextor. El menú lo busca en la carpeta
  `TMP` y, si no está, en la raíz. Siempre es el mismo fichero: cada disco que lances desde un ZIP
  sustituye al anterior, y lo que un juego grabe en él se pierde al lanzar otro. En el simulador, un
  disco de 720K lleno tarda unos 75 s a 3,58 MHz; en la máquina, con la CPU a 8 MHz, menos.
- **Si no hay `ZIPDISK.DSK`, el menú lo crea** la primera vez que hace falta: en `TMP` si la
  carpeta existe y, si no, en la raíz. Solo en FAT16, y necesita 720K libres seguidos y una entrada
  libre en el directorio; si no puede, avisa («Falta ZIPDISK.DSK en TMP») y basta copiar desde el PC
  un fichero de 720K con ese nombre. Un `ZIPDISK.DSK` de 0 bytes no vale y no se sustituye. Si la
  máquina se apaga justo mientras lo crea pueden quedar clusters perdidos, que `chkdsk` recupera.
- **Varios discos:** los `.dsk` sueltos (no los de dentro de un ZIP) de una misma carpeta cuyos
  nombres solo se diferencian en una cifra («Juego (Disk 1 of 3).dsk») se montan juntos, hasta 9.
  Arranca el que elijas y se cambia con las teclas 1-9 mientras el MSX lee el disco. Si alguno de
  los otros está fragmentado, el elegido se monta solo.
- **Mappers:** la megaram interna hace SCC, ASCII8 y ASCII16. Los juegos Konami sin SCC se parchean
  al cargarlos para que usen los registros del SCC; alguno puede no ir.
- **File-Hunter:** necesita el ESP8266. Las descargas van a la carpeta `FHUNT` de la tarjeta (FAT16).
  Sin ESP, la búsqueda tarda algo más de un minuto en dar el error.
- **DSK:** se montan con la emulación de disco de Nextor. La imagen ha de estar sin fragmentar.

## Estado

- **Probado en un MSXBOOK:** con la v1.0 (13/12/2026), navegador, ESC al MSX-DOS, descargas con
  File-Hunter, ZIP, lanzar juegos y la carga rápida. Con la v1.3 (14/12/2026), la pantalla nueva,
  lanzar un disco de dentro de un ZIP, la descompresión rápida y la creación de `ZIPDISK.DSK`.
- **Sin probar en el aparato:** el cambio de disco en los juegos de varios discos, el filtro de
  ZIP, el menú en inglés, la versión automática y otras máquinas OCM.
- El resto está probado en un Z80 emulado con el MegaSD, la megaram y la tarjeta simulados,
  y en openMSX con la BIOS real. La creación de `ZIPDISK.DSK`, además, sobre tarjetas formateadas
  con `mkfs.fat` y con MSX SD Maker, revisadas después con `fsck.fat` y montadas en Linux.

## Créditos y licencias

Ver [LICENCIAS.md](LICENCIAS.md) ([en inglés](LICENSES.md)). En corto: el menú es GPL-3.0 (deriva del menú del
[Goa'uld SD de jabadiagm](https://github.com/jabadiagm/MSXgoauldSD_tn20k)); la capa de la tarjeta
viene del driver OCM-MegaSDHC de KdL y Manuel Pazos; las ROM del `.DAT` son del OCM-SDBIOS Pack de
KdL y se reparten como él: **sin uso comercial**. MSX es una marca de MSX Licensing Corporation.

