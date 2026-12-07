# TapSum: fact sheet (Meta ads pack, 3 Dec 2026)

Category: **Learning game** (parent-facing; the child is the player). Playbook: Step 1b, column 2.

| Field | Value | Source |
|---|---|---|
| Name | TapSum: Memory Math | marketing/STORE_LISTING.md §1 |
| Package / bundle id | com.rehovot.game.tapsum | capacitor.config.ts |
| Developer | Rehovot Games (legal name still marked CONFIRM in the listing) | STORE_LISTING.md §1 |
| One-line pitch | "Remember the numbers, tap the total! A fun mental math game for ages 5 and up." | marketing/android/metadata/en-US/short_description.txt |
| Tagline in game | "Remember. Count. Tap!" | full_description.txt, in-game title screen |
| Audience | Parents of children 5+, plus teens and adults as players | STORE_LISTING.md §2 |
| Pricing | Free to download. Interstitial ads between games, optional rewarded video, optional "buy us a coffee" donation | STORE_LISTING.md §1-2, docs/GAME_ESSENTIALS.md §1 |
| Ads | **Yes** (so never write "No ads") | same |
| Android store link | https://play.google.com/store/apps/details?id=com.rehovot.game.tapsum | src/config/Share.ts |
| iOS store link | **UNKNOWN**: App Store id is empty, the iOS listing is not live yet | src/config/Share.ts, STORE_LISTING.md §3 |
| Rating / downloads / reviews | **UNKNOWN**: not in the folder, so none are used in any ad | n/a |

## USPs used in this pack (all verified in the folder)

| Claim | Proof | Source |
|---|---|---|
| 3 levels: Little Learner (ages 5-8), Explorer (ages 9-12), Brain Trainer (teens & adults) | Profile names, ages, blurbs; each level keeps its own best score | src/game/constants/GameConstants.ts (PROFILES), full_description.txt |
| Little Learner: "Small numbers, more time". Brain Trainer: "Bigger numbers, faster" | Profile blurbs and timer settings | GameConstants.ts |
| Colour-coded place-value buttons: +1 yellow, +10 blue (higher values unlock as numbers grow) | Real play screenshot; "Colour-coded buttons for ones, tens and hundreds make place value easy to see" | marketing/source/raw/play.png, full_description.txt |
| Summy the mascot; earn stars, unlock outfits and scenes | 10 unlockable outfits + Plain, 9 scenes | src/game/constants/Outfits.ts, wardrobe screenshot |
| Free to download | See pricing row | STORE_LISTING.md |
| Numbers appear one at a time, player keeps the total in their head, then taps it | How-to-play section | full_description.txt |

Not claimed anywhere: "No ads", "100% free", learning outcomes, grades, IQ, ratings, download counts, awards.

## Art used (all from the folder)

- resources/icon.png (app icon)
- marketing/source/raw/play.png, profiles.png, wardrobe.png (real in-game captures, 1170x2532)
- Summy mascot: redrawn from the game's own Mascot.ts primitives (same shapes and colours as in-game), as in the earlier campaign
- Game audio for the videos: public/assets/audio/tap.mp3, success.mp3, reward.mp3, background-music.mp3 (the game's own sounds)
- Fonts: Coiny (the game's font, used for the wordmark and number tiles); Arial Rounded Bold for headlines (Coiny draws "v" like "u")
- The phone screens in the videos' gameplay scenes are a code replica of the real play screen (marketing/campaign-nov2026/source/phone.js), driven by the game's real layout and colours

## Open items for you to confirm

1. iOS link and iOS launch date (until then, run Android-only app campaigns).
2. Play Console target-age answers start at 6 (STORE_LISTING.md §2) while the game and short description say "ages 5 and up" and Little Learner is "Ages 5-8". The ads use the game's own labels; make sure they match what is declared.
3. Target countries and daily budget.
4. Meta developer account / SDK for app-install optimisation.

## Menu and selection (Step 1c)

**A. Features**
1. 3 levels, ages 5 to adult **(picked)**
2. Colour-coded place value **(picked)**
3. Remember the total, tap it (core mechanic; shown in the videos, not a main message)
4. Hot streaks and daily streak (not picked)
5. Summy mascot + wardrobe **(picked)**
6. Free to play **(picked)**
7. Guided first game, no chat / no personal info (not picked)
8. Leaderboards and share your score (not picked)

**B. Things to add**
1. Real gameplay screenshots **(picked)**
2. Summy mascot **(picked)**
3. App icon + "Free to download" tag **(picked)**
4. Level picker screen (used inside the "every age" ad, not picked separately)

**C. Format and scope**
Images 3 concepts x 3 sizes **(picked)**; 2 videos 15s + one 6s cut **(picked)**; English only **(picked)**; carousel (not picked).

Not picked but available for a later run: hot streaks, guided first game / family-safe points, leaderboards, carousel.
