# Verify my signatures

1. Download [pgp.asc](/keys/pgp.asc), [ssh.txt](/keys/ssh.txt) and [ssh.txt.asc](/keys/ssh.txt.asc) into one folder.
2. Import the key:

```sh
gpg --import pgp.asc
```

3. Compare the fingerprint with one you got through another channel:

```sh
gpg --fingerprint 04F3FB413C53A839B72E525CFB8543E1A728E18C
```

4. Verify the SSH key:

```sh
gpg --verify ssh.txt.asc ssh.txt
```

Look for `Good signature`. The "not certified with a trusted signature" warning is expected until you mark the key as trusted.
