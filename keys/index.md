# Keys and verification

## PGP

- Algorithm: Ed25519 (signing) + CV25519 (encryption)
- Created: 2026-12-22
- Expires: 2027-12-22

Fingerprint:

```text
04F3 FB41 3C53 A839 B72E 525C FB85 43E1 A728 E18C
```

Download: [public key](/keys/pgp.asc), [signature](/keys/pgp.asc.asc)

## SSH

```text
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIHuxfsYymFMhW7hOhWYVP256yE3UUiuTM7VJYMZq++QT 6f266fdc1baf2e37@protonmail.com
```

Fingerprint:

```text
SHA256:Xq4Q31iFteHiMqMU50gnRHQZikgFWcn+nsRCyFcfJlY
```

Download: [SSH key](/keys/ssh.txt), [signature](/keys/ssh.txt.asc)

## Verify

Download the files into one folder, then import the key and check its fingerprint:

```sh
gpg --import pgp.asc
gpg --fingerprint 04F3FB413C53A839B72E525CFB8543E1A728E18C
```

Verify the signatures:

```sh
gpg --verify pgp.asc.asc pgp.asc
gpg --verify ssh.txt.asc ssh.txt
```

> Verify the PGP fingerprint independently through another trusted channel.
