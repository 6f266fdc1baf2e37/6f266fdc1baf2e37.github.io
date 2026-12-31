<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:4338ca,100:06b6d4&height=160&text=Cryptographic%20Identity&fontColor=ffffff&fontSize=36" width="100%" alt="Cryptographic Identity">

![PGP](https://img.shields.io/badge/PGP-Ed25519-4338ca?style=for-the-badge&logo=gnuprivacyguard&logoColor=white)
![SSH](https://img.shields.io/badge/SSH-Ed25519-0891b2?style=for-the-badge&logo=openssh&logoColor=white)

</div>

---

## PGP

| Property | Value |
|:--|:--|
| Primary algorithm | Ed25519 |
| Encryption subkey | CV25519 |
| Created | 2026-12-22 |
| Expires | 2027-12-22 |

### Fingerprint

```text
04F3 FB41 3C53 A839 B72E 525C FB85 43E1 A728 E18C
```

### Files

| File | Description |
|:--|:--|
| [`pgp.asc`](https://raw.githubusercontent.com/6f266fdc1baf2e37/6f266fdc1baf2e37.github.io/main/keys/pgp.asc) | Public key |
| [`pgp.asc.asc`](https://raw.githubusercontent.com/6f266fdc1baf2e37/6f266fdc1baf2e37.github.io/main/keys/pgp.asc.asc) | Detached signature |

---

## SSH

### Public key

```text
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIHuxfsYymFMhW7hOhWYVP256yE3UUiuTM7VJYMZq++QT 6f266fdc1baf2e37@protonmail.com
```

### Fingerprint

```text
SHA256:Xq4Q31iFteHiMqMU50gnRHQZikgFWcn+nsRCyFcfJlY
```

### Files

| File | Description |
|:--|:--|
| [`ssh.txt`](https://raw.githubusercontent.com/6f266fdc1baf2e37/6f266fdc1baf2e37.github.io/main/keys/ssh.txt) | Public SSH key |
| [`ssh.txt.asc`](https://raw.githubusercontent.com/6f266fdc1baf2e37/6f266fdc1baf2e37.github.io/main/keys/ssh.txt.asc) | Detached signature |

---

## Verification

Import the public PGP key:

```sh
gpg --import pgp.asc
```

Check the fingerprint:

```sh
gpg --fingerprint 04F3FB413C53A839B72E525CFB8543E1A728E18C
```

Verify both signatures:

```sh
gpg --verify pgp.asc.asc pgp.asc
gpg --verify ssh.txt.asc ssh.txt
```

> [!IMPORTANT]
> Always verify the PGP fingerprint through an independent trusted channel before trusting the key.

---

<div align="center">

`6f266fdc1baf2e37` · `Cryptographic identity`

</div>
