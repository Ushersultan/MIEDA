# Android 1.3.7 — versionCode 16

Prepared for the next signed Codemagic build. Confirm code 16 is unused in all Play tracks before upload.

## Notes de version (fr-FR)
- Registre des serviteurs actualisé.
- Contacts pastoraux réservés aux comptes connectés.
- Activation des fonctionnalités Pasteur par l’administrateur, sans code.
- Messages vidéo du Prophète dans Méditation, classés par date.
- Catalogue vidéo actualisable depuis l’administration.

## Release notes (en-US)
- Updated servant registry.
- Pastoral contact details available to signed-in accounts.
- Administrator-managed pastor activation without invitation codes.
- Dated video messages from the Prophet in Meditation.
- Videos managed remotely from the administrator dashboard.

## Checks before production
Use the existing `mieda-android-release` workflow on main. Retain the original upload key (`mieda_upload`) and app ID `org.eglisesmieda.app`. Test sign-in, restricted contacts, admin MFA and manual activation, dated video playback and YouTube fallback on Android. This file records preparation, not a successful signed build or Play submission.
