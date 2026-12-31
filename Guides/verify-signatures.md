<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:4338ca,100:06b6d4&height=160&text=Verification&fontColor=ffffff&fontSize=42" width="100%" alt="Verification">

![GPG](https://img.shields.io/badge/GPG-Ed25519-4338ca?style=for-the-badge&logo=gnuprivacyguard&logoColor=white)
![SSH](https://img.shields.io/badge/SSH-Ed25519-0891b2?style=for-the-badge&logo=openssh&logoColor=white)

</div>

---

## Verify signatures

### 1. Download files

Download the following files into the same directory:

| File | Purpose |
|:--|:--|
| [`pgp.asc`](pgp.asc) | Public PGP key |
| [`pgp.asc.asc`](pgp.asc.asc) | Public key signature |
| [`ssh.txt`](ssh.txt) | SSH public key |
| [`ssh.txt.asc`](ssh.txt.asc) | SSH signature |

### 2. Import the public key

```sh
gpg --import pgp.asc
```

### 3. Check the fingerprint

```sh
gpg --fingerprint 04F3FB413C53A839B72E525CFB8543E1A728E18C
```

Compare the fingerprint with the one published below. For security, obtain the expected fingerprint through an independent trusted channel.

### 4. Verify signatures

Verify the PGP public key:

```sh
gpg --verify pgp.asc.asc pgp.asc
```

Verify the SSH public key:

```sh
gpg --verify ssh.txt.asc ssh.txt
```

### Expected result

```text
Good signature from ...
```

> [!IMPORTANT]
> A `Good signature` confirms that the file matches the signature. It does not independently establish the identity of the signer.
>
> The `not certified with a trusted signature` warning is normal if you have not established trust in the signing key.

---

<div align="center">

`GPG` · `Ed25519` · `OpenSSH`

</div>
