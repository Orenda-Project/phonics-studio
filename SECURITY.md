# Security

Phonics Studio is a static site: there is no server and no account system. The things worth reporting are a leaked secret, a vulnerable dependency we ship, or a way for the site to run untrusted code.

- Report privately through <https://github.com/Orenda-Project/phonics-studio/security/advisories/new>. Please do not open a public issue for a vulnerability.
- API keys you type into Audio Settings (ElevenLabs, Azure, Google) are kept in your browser's local storage only and are sent only to that provider.
- If you find copyrighted or private audio in this repository, report it the same way and we will remove it.
