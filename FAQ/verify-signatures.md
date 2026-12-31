<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:4338ca,100:06b6d4&height=170&text=Signature%20Verification&fontColor=ffffff&fontSize=38" width="100%" alt="Signature Verification">

![GPG](https://img.shields.io/badge/GPG-Verification-4338ca?style=for-the-badge&logo=gnuprivacyguard&logoColor=white)
![Ed25519](https://img.shields.io/badge/Algorithm-Ed25519-0891b2?style=for-the-badge)
![SHA256](https://img.shields.io/badge/Fingerprint-SHA256-2563eb?style=for-the-badge)

[Files](#files) · [Import](#import) · [Fingerprint](#fingerprint) · [Verify](#verify) · [Results](#results)

</div>

---

<a id="files"></a>
## Files

Download all four files into the same directory.

| File | Description |
|:--|:--|
| [`pgp.asc`](https://raw.githubusercontent.com/6f266fdc1baf2e37/6f266fdc1baf2e37.github.io/main/keys/pgp.asc) | PGP public key |
| [`pgp.asc.asc`](https://raw.githubusercontent.com/6f266fdc1baf2e37/6f266fdc1baf2e37.github.io/main/keys/pgp.asc.asc) | PGP public key signature |
| [`ssh.txt`](https://raw.githubusercontent.com/6f266fdc1baf2e37/6f266fdc1baf2e37.github.io/main/keys/ssh.txt) | SSH public key |
| [`ssh.txt.asc`](https://raw.githubusercontent.com/6f266fdc1baf2e37/6f266fdc1baf2e37.github.io/main/keys/ssh.txt.asc) | SSH public key signature |

<a id="import"></a>
## Import public key

Import the PGP public key into your GPG keyring:

```sh
gpg --import pgp.asc
```

<a id="fingerprint"></a>
## Fingerprint verification

Display the imported key fingerprint:

```sh
gpg --fingerprint 04F3FB413C53A839B72E525CFB8543E1A728E18C
```

Expected fingerprint:

```text
04F3 FB41 3C53 A839 B72E 525C
FB85 43E1 A728 E18C
```

Compare it with a fingerprint obtained through an independent trusted channel.

<a id="verify"></a>
## Verify signatures

Verify the detached signature of the PGP public key:

```sh
gpg --verify pgp.asc.asc pgp.asc
```

Verify the detached signature of the SSH public key:

```sh
gpg --verify ssh.txt.asc ssh.txt
```

<a id="results"></a>
## Expected results

A successful verification should report:

```text
Good signature from "..."
```

| Output | Meaning |
|:--|:--|
| `Good signature` | File matches the signature |
| `BAD signature` | File does not match the signature |
| `No public key` | Signing key is unavailable |
| `not certified with a trusted signature` | GPG trust has not been established |

> [!IMPORTANT]
> `Good signature` confirms cryptographic integrity and that the signature was made by the corresponding private key. It does not independently prove the identity of its owner.
>
> Always compare the PGP fingerprint through an independent trusted channel.

---

<div align="center">

`GPG` · `OpenPGP` · `Ed25519` · `OpenSSH`

</div>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:4338ca,100:06b6d4&height=90&section=footer" width="100%" alt="">
