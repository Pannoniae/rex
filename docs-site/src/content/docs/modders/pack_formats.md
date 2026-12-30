---
title: Pack file formats
description: The layout of the .pack and .pak archives REX and M2EX read, for people who write modding tools.
---

**REX and M2EX.** This page is for people who write tools. It describes the archives the games read. All numbers are little-endian and unsigned, and nothing is padded unless it says so.

| Format | Used by | Compression | File names |
|---|---|---|---|
| `.pack` version 3 | original Medieval II | LZO, in 64 KB pieces | ASCII |
| `.pack` version 4 | new in REX and M2EX | zstd, one frame per file | UTF-8 |
| `.pak` (`PAK0`, `PAK1`) | original Rome | none | 16-bit characters |

In every format, names compare in lower case with `/` between folders.

## .pack version 3

```
header
  u32  magic            "PACK" (0x4B434150)
  u32  version          0x00030000
  u32  number of files
  u32  size of the name table
  u32  size of the piece table
name table, one record per file, sorted by name
  u32  offset of the file's data in the pack
  u32  index of its first entry in the piece table
  u32  size when unpacked
  u32  size in the pack
  char name[]           ends with a zero byte
piece table
  u32  packed size of each 64 KB piece
file data
```

- A file is cut into pieces of 65,536 bytes, so it has `(size - 1) / 65536 + 1` of them.
- Each piece is packed with LZO1X-1. A piece that doesn't shrink below 98% is stored as it is. You can tell because its packed size equals its unpacked size.

## .pack version 4

```
header
  u32  magic            "PACK" (0x4B434150)
  u32  version          0x00040000
  u32  number of files
  u32  size of the name table
  u32  flags            must be 0
offset table
  u32  per file: where its record starts in the name table, in name order
name table, each record starts on a multiple of 8 bytes
  u64  offset of the file's data in the pack
  u32  size when unpacked
  u32  size in the pack
  u8   packing          0 = stored, 1 = not allowed, 2 = zstd
  char name[]           lower case, ends with a zero byte, padded with zeros
file data
```

- Each file is one zstd frame, or its plain bytes when stored. A stored file has the same size in both fields.
- The games refuse a pack whose flags aren't 0, or that uses packing 1.
- Offsets are 64-bit, so a pack can be larger than 4 GB. One file can't.
- Any standard zstd library can read the frames.

Mods made for the original games can keep using version 3. Both games read both.

## .pak

```
header
  char magic[4]         "PAK0" or "PAK1"
  u32  length of the name block, in 16-bit characters
  u32  number of files
  u32  alignment        only in PAK1
name block
  the names one after another, each ending with a zero character
offset table
  u32  per file: where its data ends
file data
```

- Files aren't compressed.
- The first file starts right after the offset table. Every other file starts where the one before it ends. In `PAK1`, each start is rounded up to the alignment.
