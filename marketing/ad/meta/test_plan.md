# TapSum: Meta test plan

All budget figures are starting suggestions. Adjust to your account.

## Objective and setup
- **Objective:** App promotion, installs. Optimisation event: App installs (move to an in-app event such as first round finished once the Meta SDK reports it).
- **Store:** Google Play link only for now. The iOS listing is not live (UNKNOWN launch date).
- **Placements:** Advantage+ placements (Feed, Stories, Reels). Use the 1080x1350 and 1080x1920 files first, 1080x1080 as backup.
- **CTA:** Install Now.

## First test (Learning-game playbook): parent-benefit hook vs child-fun hook
| Concept | Hook type | Hypothesis |
|---|---|---|
| A: Mental math for every age | Parent benefit (one game for the family) | Wide appeal; lowest cost per install from parents with children of mixed ages |
| B: Place value, in colour | Parent benefit (concrete learning feature) | Highest click-through from parents who care about school maths |
| C: Meet Summy | Child fun | Strongest thumb-stop in Stories/Reels, possibly weaker install intent |

- 3 concepts x 2 hooks (primary + alternate hook 1 from ad_copy.md), static image and video each. Equal budget split.
- Videos: video 1 (A), video 2 (B + Summy end), 6s cut (B) for Stories/bumpers.

## Budget and duration
- Suggested start: USD 5-10 per day per ad set, 3 ad sets. Run 5-7 days before judging.

## Audiences (no sensitive-attribute targeting)
1. **Interest-based:** parents aged 25-50; interests like parenting, homeschooling, educational apps, children's education.
2. **Geo split:** one ad set for the main English-speaking markets, one for other markets you want to test (countries UNKNOWN, confirm).
3. **Broad:** country only, ages 25-55, let Advantage+ audience find installers.
- Do **not** build remarketing lists of children or use child-directed targeting. Address the parent.

## KPIs and decision rules
- **Link CTR**, **CPI**, **CPC**, **install-to-open rate**, and cost per first round (if the SDK event exists).
- Pause an ad after ~1,000 impressions if its link CTR is clearly below the ad-set average (for example under half).
- After 5-7 days, move budget to the concept with the lowest CPI that also has install-to-open at or above the group; then test that concept's alternate hooks and the other video cuts.
- A concept with good CTR but poor install-to-open is probably over-promising: check copy before scaling.

## Pre-publish checklist
- [ ] Play Store link opens the right app
- [ ] "Free to download" matches the store listing (ads + optional donation)
- [ ] Ages used in ads match Play target-age answers (listing says 6+, game says 5+): UNKNOWN, confirm
- [ ] Every number in copy matches fact_sheet.md
- [ ] Text readable on a phone; Stories/Reels content inside the safe zones (top 250px, bottom 340px free)
- [ ] Meta ad account, payment method, app registered, SDK or MMP ready
- [ ] No claims of results, no "No ads", no ratings or download counts
