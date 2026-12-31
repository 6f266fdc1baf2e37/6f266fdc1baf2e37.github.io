<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:4338ca,100:06b6d4&height=190&text=6f266fdc1baf2e37&fontColor=ffffff&fontSize=46&desc=%2Fhome%2Fdubina%20%C2%B7%20GNU%2FLinux&descAlignY=65" width="100%" alt="6f266fdc1baf2e37">

<a href="#about"><img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&size=20&pause=900&color=22D3EE&center=true&vCenter=true&width=600&lines=Gentoo+%C2%B7+OpenRC+%C2%B7+bspwm;Linux+internals+%26+system+programming;Embedded+development+%26+microcontrollers" alt="typing"></a>

![Gentoo](https://img.shields.io/badge/OS-Gentoo-54487A?logo=gentoo&logoColor=white&style=for-the-badge) ![OpenRC](https://img.shields.io/badge/Init-OpenRC-2563eb?style=for-the-badge) ![bspwm](https://img.shields.io/badge/WM-bspwm-7c3aed?style=for-the-badge)

![fish](https://img.shields.io/badge/Shell-fish-0891b2?style=for-the-badge) ![Neovim](https://img.shields.io/badge/Editor-Neovim-57A143?logo=neovim&logoColor=white&style=for-the-badge) ![Rust](https://img.shields.io/badge/Rust-main_learning-b7410e?logo=rust&logoColor=white&style=for-the-badge) ![Go](https://img.shields.io/badge/Go-second_priority-00ADD8?logo=go&logoColor=white&style=for-the-badge) ![PGP](https://img.shields.io/badge/PGP-Ed25519-success?logo=gnuprivacyguard&logoColor=white&style=for-the-badge)

[🐧 About](#about) · [🖥 Environment](#env) · [🦀 Languages](#lang) · [🧰 Tools](#tools) · [💻 Hardware](#hw) · [🔐 Keys](#keys) · [✅ Verify](#verify)

</div>

---

<a id="about"></a>
## 🐧 About

Linux user and beginner developer exploring systems programming and embedded development.

**Interests**

- Linux internals
- System programming
- CLI/TUI development
- Embedded development
- Microcontrollers

<a id="env"></a>
## 🖥 Environment

| Component | Setup |
|:--|:--|
| OS | Gentoo Linux |
| Init | OpenRC |
| Kernel | Linux |
| WM | bspwm |
| Display | X11 |
| Shell | fish |
| Editor | Neovim |
| Filesystem | Btrfs |
| Networking | Tailscale |
| Containers | Docker (beginner) |

<a id="lang"></a>
## 🦀 Languages

| Language | Status |
|:--|:--|
| Rust | Main learning |
| Go | Second priority |
| Python | Learning · Small scripts |
| Lua | Learning · Small scripts |

<a id="tools"></a>
## 🧰 Tools

| Category | Tools |
|:--|:--|
| Version control | Git |
| Build systems | Cargo, GNU Make, CMake, Meson, Ninja |
| Compilers | GCC, Clang / LLVM |
| Debuggers | GDB |
| Formatters | rustfmt, gofmt, clang-format |
| Linters | Clippy, luacheck |
| Package management | emerge, rustup, pip, LuaRocks |
| Embedded development | PlatformIO, esptool, picotool |
| Terminal utilities | tmux, fzf, ripgrep |
| System utilities | ccache, genkernel, doas |
| Security | GPG, OpenSSH |

<a id="hw"></a>
## 💻 Hardware

**Lenovo ThinkPad T470s**

- Intel Core i5-6300U
- Intel HD Graphics 520

## 🗺 Development

![projects](https://img.shields.io/badge/projects-none_yet-orange?style=flat-square)

No projects to showcase yet.

<a id="keys"></a>
## 🔐 Cryptographic identity

### PGP

- Algorithm: Ed25519 (signing) + CV25519 (encryption)
- Creation: 2026-12-22
- Expiration: 2027-12-22

Fingerprint:

```text
04F3 FB41 3C53 A839 B72E 525C FB85 43E1 A728 E18C
```

Public key: [`keys/pgp.asc`](keys/pgp.asc)

### SSH

```text
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIHuxfsYymFMhW7hOhWYVP256yE3UUiuTM7VJYMZq++QT 6f266fdc1baf2e37@protonmail.com
```

Fingerprint:

```text
SHA256:Xq4Q31iFteHiMqMU50gnRHQZikgFWcn+nsRCyFcfJlY
```

<a id="verify"></a>
## ✅ Verification

```mermaid
flowchart LR
  K[keys/pgp.asc] -->|import| G[gpg]
  G --> F{fingerprint matches?}
  F -->|yes| R[verify signatures]
  F -->|no| S[stop: do not trust]
```

Import the public key:

```sh
gpg --import keys/pgp.asc
```

Check its fingerprint:

```sh
gpg --fingerprint 04F3FB413C53A839B72E525CFB8543E1A728E18C
```

Verify the signed README:

```sh
gpg --verify README.md.asc
```

Verify the detached signature of the public key:

```sh
gpg --verify keys/pgp.asc.asc keys/pgp.asc
```

> [!IMPORTANT]
> Verify the PGP fingerprint independently through another trusted channel.

> [!NOTE]
> `README.md.asc` is a clearsigned copy of this file: `gpg --verify` checks the text inside it, not `README.md`.

<div align="center">

`6f266fdc1baf2e37` · 2026

</div>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:4338ca,100:06b6d4&height=100&section=footer" width="100%" alt="">

