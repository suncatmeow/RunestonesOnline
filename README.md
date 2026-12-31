# BattleMage v202 r449 · Clear Passage

This package includes the complete offline client and the matching online service. Keep a separate backup of your server data and player exports before upgrading. Install locked dependencies with npm ci, then run npm start. Preserve your environment variables and database paths. The existing v1beta provider configuration is retained.

The Tactics campaign and local collection belong to the browser profile. Export the combined backup before changing file names, origins or devices. The current client keeps the prior campaign format. Local practice, the shared table and normal card matches retain separate deck and reward rules.

## Earlier release notes

# BattleMage v202 r446 · The Last Mile

## Campaign and mobile

In the quarry, secure the brace and let Priest act. The miners can escape as soon as the path is clear regardless of Priest’s skill. The turn controls accept a quick tap after panning. On smaller screens the stat picker leaves more room for Later.

The 3D renderer skips ground geometry outside the camera and builds terrain in a typed buffer. The software renderer caches a stationary battlefield and the travel globe uses less work per pixel.

## Inventory

Tap a Bag item to inspect its card. Equip opens the party roster with that item selected. Pick a traveler and confirm the change. Tap a worn item for Unequip or Replace. Back returns to the party roster.

## Saves

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server patch

Includes RunestonesOnline commit 342135450850ea2973bdf7fa4f89b1958cdde1c8. The Google Gen AI adapter explicitly requests v1beta. The server source matches that commit except for the r446 client revision marker.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r446 and 1.10.452. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r446-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r445 · Field Command

## Campaign · r444 and r445

During recruitment, guests bring the same skill and equipped kit they will have when they join. The dialogue log respects the current scene. Several battlefield approaches and camera shots have changed.

Party die promotions keep enough bonus to preserve the previous average. Call Horse and Call Ox still use movement. Mounted attacks respect mission boundaries. The Demon Gate can send six reinforcements in total. In larger deployments the Handler shields the east lock against the first ranged hit. When all the defenders at the towers are down and Solgata is alone, hold one tower for a round before taking the second.

At the three gates, tap Auto-fill to distribute all available travelers by experience and equipment. You can still edit the groups before setting out. A locked deployment stays locked.

## Inventory

Tap a Bag item to inspect its card. Equip opens the party roster with that item selected. Pick a traveler and confirm the change. Tap a worn item for Unequip or Replace. Back returns to the party roster.

## Saves

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server patch

Includes RunestonesOnline commit 342135450850ea2973bdf7fa4f89b1958cdde1c8. The Google Gen AI adapter explicitly requests v1beta. The server source matches that commit except for the r445 client revision marker.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r445 and 1.10.451. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r445-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r443 · The Cattle Road

## Campaign

Help the villagers in Orcynia. The Arms Teacher arrives during the defense and Red Ox follows. Warrior learns Call Ox after victory. Knight has Call Horse from the start. Use Call before moving. Calling a mount or dismounting uses movement and leaves an action. Next round the mare gives +3 movement and the ox gives +2. Cavalry charge and Trample require a clear straight lane of 2–6 tiles. They spend movement and the attack.

Mounted fighters occupy one square and one party place each. Existing saves keep their story. Retired Ox equipment returns to the Bag. The Ox’s individual XP retires with him. Keep your original backup to go back to the previous version.

The pass now accepts all six KOs in a full-party escort. Armorica counts the orchard guards. The Sealed Cave checks all four reserve positions before placing a single spearman. New 3D landmarks follow the mission state, including the inscription, brakes and both safe crest tiles.

## Inventory

Tap a Bag item to inspect its card. Equip opens the party roster with that item selected. Pick a traveler and confirm the change. Tap a worn item for Unequip or Replace. Back returns to the party roster.

## Saves

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server patch

Includes RunestonesOnline commit 342135450850ea2973bdf7fa4f89b1958cdde1c8. The Google Gen AI adapter explicitly requests v1beta. The server source matches that commit except for the r443 client revision marker.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r443 and 1.10.450. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r443-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r442 · The Guild Register

## Campaign

Verification edition for the completed When to Come Looking campaign. Keep your r441 checkpoint and use Continue to return to your current scene. You can watch the credits again and replay the ending through Memories after registration.

## Inventory

Tap a Bag item to inspect its card. Equip opens the party roster with that item selected. Pick a traveler and confirm the change. Tap a worn item for Unequip or Replace. Back returns to the party roster.

## Saves

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server patch

Includes RunestonesOnline commit 342135450850ea2973bdf7fa4f89b1958cdde1c8. The Google Gen AI adapter explicitly requests v1beta. The server source matches that commit except for the r442 client revision marker.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r442 and 1.10.449. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r442-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r441 · When to Come Looking

## Campaign

Continue your r440 save by the reflecting pool. The epilogue follows the party through the inquiry and the voyage home. Watch eleven animated scenes alongside the credits, then return to the Travelers’ Guild years later. Skip to registration goes directly to the last scene.

Your story saves after each line and credit shot. On completion you can revisit the scenes in Memories and replay the credits. Neither changes your party or repeats the rewards.

## Inventory

Tap a Bag item to inspect its card. Equip opens the party roster with that item selected. Pick a traveler and confirm the change. Tap a worn item for Unequip or Replace. Back returns to the party roster.

## Saves

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server patch

Includes RunestonesOnline commit 342135450850ea2973bdf7fa4f89b1958cdde1c8. The Google Gen AI adapter explicitly requests v1beta. The server source matches that commit except for the r441 client revision marker.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r441 and 1.10.448. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r441-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r440 · The Other Side of the Door

## Campaign

At the inner door, choose Enter the sanctuary. You can adjust Solgata’s training and equipment before the final duel.

Watch the reflecting pool. Each of seven memories teaches a move or a way to survive. You can open the Duel guide during the fight. Basic attacks can win even if you skipped every optional mission.

Only Solgata earns 20 XP for this KO. Victory commits supplies and training. Withdraw or retry after defeat with supplies restored. This build ends by the pool. Keep your combined backup for the closing scene and credits.

## Inventory

Tap a Bag item to inspect its card. Equip opens the party roster with that item selected. Pick a traveler and confirm the change. Tap a worn item for Unequip or Replace. Back returns to the party roster.

## Saves

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server patch

Includes RunestonesOnline commit 342135450850ea2973bdf7fa4f89b1958cdde1c8. The Google Gen AI adapter explicitly requests v1beta. The server source matches that commit except for the r440 client revision marker.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r440 and 1.10.447. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r440-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r439 · Raise the Seven

## Campaign

At the Antarctic reunion, choose Enter the hall. Take Solgata and up to four travelers. King and Queen join as playable guests. All three must survive. You can rearrange equipment at the landing.

Inspect each of the seven copies to learn its counter. Fight normally or use the remembered counters. The Master sacrifices an intact ring to escape a lethal blow. Once all seven are broken, get him away from his ward and finish the fight. He survives for the inquiry.

During this operation, a credited party finisher earns 20 XP per KO. Victory commits supplies and training, and Kit returns anything he has stolen. Withdraw or lose to choose the party again without spending items. The story continues through the signal at the inner door.

## Inventory

Tap a Bag item to inspect its card. Equip opens the party roster with that item selected. Pick a traveler and confirm the change. Tap a worn item for Unequip or Replace. Back returns to the party roster.

## Saves

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r439 and 1.10.446. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r439-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r438 · Three Gates

## Campaign

From the party’s quarters in Delphi, choose Morning council. The fleet heads for Antarctica. On the split screen, tap any traveler and choose a destination. Each gate takes its commander and one to four travelers. Solgata must join one front. Link Warrior and the Red Ox to keep them together for two places. The first launch fixes all three rosters and equipment.

Open the gates in any order. Protect the local commander and Solgata on her own front. West, break both drums before the third shot or silence the crew to stop the clock. East, turn mirrors sideways with Queen or break them from cover. Defeat all three casters and take the winch. Center, preview and confirm the Yellow Commander’s swap. Take the brass landing and defeat the gatekeeper.

Victory saves the column’s used items, training and 20 XP per enemy KO for each finisher. If you lose or withdraw, the other gates keep their progress. Reloading during a battle returns to the gate selection screen. The story reaches the reunion in the lower hall.

## Inventory

Tap a Bag item to inspect its card. Equip opens the party roster with that item selected. Pick a traveler and confirm the change. Tap a worn item for Unequip or Replace. Back returns to the party roster.

## Saves

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r438 and 1.10.445. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r438-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r437 · The Glass Wall

## Campaign

Once all three floors of the Eye are clear, check your remaining Delphi assignments at the inner door. Continue into the sanctuary and prepare Solgata to face the White Fairy. Calls must stay inside the glass. After two cuts, move clear of the marked lane and attack from the teal tiles.

The adventure continues after either outcome. Solgata earns 20 XP for defeating the Fairy. Any spent item is consumed when the duel ends. Withdraw or exit before resolution to return to preparation without changing rewards. Unfinished White and Black orders pass to the allies at resolution and give the party no rewards. The Alliance report in Delphi shows the results. The current route ends after the conversation in the party’s quarters.

## Inventory

Tap a Bag item to inspect its card. Equip opens the party roster with that item selected. Pick a traveler and confirm the change. Tap a worn item for Unequip or Replace. Back returns to the party roster.

## Saves

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r437 and 1.10.444. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r437-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r436 · Three Watches

## Campaign

Finish the Yellow orders at Delphi, cross to Ger and complete the prince’s escort. Continue at the rim of the Eye. Choose up to four companions for Solgata. On the stair, watch the sentinel’s warning, pull both spikes and defeat the sappers. In the cistern, reach both balconies and close the sluices before the fourth rise. In the hall, keep at least one lamp burning for three rounds.

Each floor awards 12 silver plus collected drops. The fighter who scores a KO gains 20 XP. A battle checkpoint resumes at deployment. At each landing you can visit Drunk’s stores or return to Delphi to take a remaining volunteer order. The inner door lists the orders that allies will eventually finish without a reward for the party. In this build the story pauses inside the sanctuary and all unfinished orders remain available.

## Inventory

Tap a Bag item to inspect its card. Equip opens the party roster with that item selected. Pick a traveler and confirm the change. Tap a worn item for Unequip or Replace. Back returns to the party roster.

## Saves

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r436 and 1.10.443. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r436-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r435 · The Third Well

## Campaign

Complete the four Yellow orders at Delphi and sail for Ger. At the western quay, tap The Prince at the Quay. Stop the chain crew before the fourth winding and defeat the captain. At the third well, block the wagons or defeat their drivers before they tip their loads, then defeat the mounted escort. Keep Solgata, Dancer and the prince alive. The prince is a guest outside the five party slots.

Victories grant 12 silver plus the drops you collect. Each party member gains 20 XP per enemy they personally KO. Battle checkpoints resume at deployment. Return to Delphi at a safe stop for unfinished orders. This release ends on the outer rim of the Eye.

## Inventory

Tap a Bag item to inspect its card. Equip opens the party roster with that item selected. Pick a traveler and confirm the change. Tap a worn item for Unequip or Replace. Back returns to the party roster.

## Saves

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r435 and 1.10.442. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r435-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r434 · The Road to Ger

## Campaign

Open Alliance orders at the Delphi camp after the quay scene. Complete the four Yellow jobs in any order to call the council. All eight White and Black jobs stay available after the crossing. Return to Delphi and resume at Ger without repeating the council. This build ends at the western quay, before the first harbor battle. The separate practice desk cannot advance the campaign.

A KO grants its scorer 20 XP on these orders. You can spend a point during battle or keep it for Training. Equip reserves and check the Register before setting out.

## Inventory

Tap a Bag item to inspect its card. Equip opens the party roster with that item selected. Pick a traveler and confirm the change. Tap a worn item for Unequip or Replace. Back returns to the party roster.

## Saves

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r434 and 1.10.441. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r434-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r433b · Solgata’s Party

## Tactics

At the guild, choose Party → Inventory. Camps also have a direct Inventory button.
Bag shows spare copies only. Tap one to inspect the card and choose who should use it. Select Item to prepare a reserve weapon or armor for battle. It grants no passive bonuses until you switch.
In Equip, use the arrows to change travelers and drag the figure to turn it. Tap a slot to compare or remove gear. Tap the card to enlarge it. A two-handed weapon returns the shield to Bag after confirmation. The Sun Clasp is still assigned in the Delphi Register.
When aiming a spell, look for the bright violet target tiles. Softer violet shows range. Holding a target still previews its area.

Each fighter earns XP on every enemy KO they score. The XP appears over the fighter. A new level opens Training after the celebration. Choose Later to bank the point, then hold the portrait in turn order to spend it. Points apply in battle and victory saves them. Retrying or withdrawing restores the original deployment. A party summon credits its caller. Each KO is worth 20 XP, scaled by level in exploration and at Moors Port. Existing saves retain XP already earned. New recruits start with their own XP.

The results show KOs, deaths, assists and KDA. Break a ward or apply a debuff on an enemy a teammate then defeats to earn an assist. KOs decide MVP, with assists and then fewer deaths as tiebreakers. Tied fighters share MVP. Detailed scorecards last for the play session. Save files retain KO receipts for story encounters.
The boarding scene and later campaign scenes now use 3D sets. The sea chart, globe and ship navigation remain intact.

Campaign data uses the existing keys with updated validation for KO totals. The Delphi preview remains separate from the main campaign export.

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r433b and 1.10.440. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r433b-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r433 · The Eastern Front

## The Black School orders

In Battle → Tactics → Campaign, hold When to Come Looking for a little over one second and choose Open preview. At the Alliance camp, hold Under the Yellow Banner instead. The desk copies your Chapter II company if available. Otherwise it supplies a sample. The main campaign pauses at Delphi.

All twelve Delphi missions are playable in any order. This preview uses separate local progress. A copy of an earlier preview in the same browser storage keeps earned rewards and reopens simulated victories. Reloading during a battle returns to deployment. The story backup excludes preview progress.

In India, defeat each sentry, pull the three stakes and break the door for Call Rakshasa. In China, guard the stair for three rounds for help and turn the sword array against the patriarch. Earn Flying Sword. In Japan, break the Oni’s drum by the seventh beat to recruit Kitsune. In Australia, defeat the General and Fire Dragon. After the fight, pick two different pieces at the forge. Each selection saves immediately. Equip either piece from the company bag. Solgata also learns Call Fire Dragon.

## Relic Race

End three of the same starting fighter’s turns on the gem to win. The turn they arrive counts. A KO or leaving the tile clears the streak. Both sides follow this rule. Guarded Relic remains a separate objective.

## Card finds in Adventure and Tactics

Tarot is found in Britain, Armorica, Iberia, Africa, Greece, Italy, Transylvania and Australia. Look for Runes in Orcynia and Norse lands. China, India and Japan use I Ching. All three traditions can be found in the Americas and Antarctica. A seal retains its tradition when opened elsewhere. Scripted prizes retain their specified identities.

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r433 and 1.10.439. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r433-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r432 · The Western Front

## The forest and the four western orders

Monster Den opens in a forest. The wolf comes out of the rocky shelf and Hunter leads Solgata inside after victory. Character views use Hunter’s 3D model. The Card Reader retains the illustrations.

In Battle → Tactics → Campaign, press and hold When to Come Looking for a little over one second and choose Open preview. Alternatively hold Under the Yellow Banner at the Alliance camp. The preview copies a company that has completed Chapter II or supplies a sample. It contains story spoilers.

All four White missions and the four Yellow missions can be played in any order. The four Black operations still use simulated outcomes. The main campaign pauses at Delphi. The preview has separate local progress and awards no cards to the public collection. Returning to the same browser storage carries earned preview rewards forward. Simulated victories on newly playable fronts reopen. Reloading in combat returns to deployment.

Travel to North America to defend the ferry, the Amazon to rescue the explorers, Mesoamerica to free the Feathered Serpent, or the Andes to take both towers. The rewards are Call Frost Giant, Call Anaconda, Quetzalcoatl and the Sun Clasp. Reassign the clasp from Register or before a battle.

## Card finds in Adventure and Tactics

Tarot is found in Britain, Armorica, Iberia, Africa, Greece, Italy, Transylvania and Australia. Look for Runes in Orcynia and Norse lands. China, India and Japan use I Ching. All three traditions can be found in the Americas and Antarctica. A seal retains its tradition when opened elsewhere. Scripted prizes retain their specified identities.

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r432 and 1.10.438. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r432-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r431 · The Graves and the Seal

## The Moors

Open Bounty at the Guild to see all seven commissions. An Unwanted Suitor leads to Dancer at the Tavern. To Catch a Thief leads to Rogue in the Market. Both locations still welcome walk-ins. After a win, the company makes its own way back to the Guild. Choose Leave to visit another site.

## The four Yellow orders

In Battle → Tactics → Campaign, press and hold When to Come Looking for a little over one second and choose Open preview. Alternatively hold Under the Yellow Banner at the Alliance camp. The preview copies a company that has completed Chapter II or supplies a sample. It contains story spoilers.

Play any Yellow mission. Y3 takes Priest to the cemetery above the valley. Y4 takes Mage to a sealed cave in Tintagel. The eight volunteer orders still use simulated outcomes. This desk has separate local progress. On the same storage origin, the previous preview can carry over earned rewards. Previously simulated Yellow victories reopen for play. Reloading in combat returns you to the deployment screen. The main campaign still pauses after the farewell at Delphi.

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r431 and 1.10.437. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r431-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r430 · The Dispatch and the Hunt

## Yellow orders in Qedar and Savage Forest

In Battle → Tactics → Campaign, press and hold When to Come Looking for a little over one second and choose Open preview. Alternatively hold Under the Yellow Banner at the Alliance camp. The preview copies a company that has completed Chapter II or supplies a sample. It contains story spoilers.

Choose Y1 or Y2. Select companions and confirm travel. These two orders now use real battles, including guests, skills, loot and reports. During battle the menu in the upper right allows withdrawal. Reloading a battle restarts the deployment. The other ten assignments still use simulated outcomes. The practice desk has its own local progress in this release. The public campaign still pauses after the farewell at Delphi.

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r430 and 1.10.436. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r430-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r429 · The Orders at Delphi

## Under the Yellow Banner

In Battle → Tactics → Campaign, continue from Delphi at the end of Chapter II and choose Enter the command tent. The meeting and farewell save as you go. You can review both scenes in Memories once you reach camp. The campaign pauses here while the twelve assignments are in development.

For a preview, hold the campaign title When to Come Looking or the camp heading Under the Yellow Banner for a little over one second. Choose Open preview. The preview lets you pick test outcomes and includes story spoilers. It uses a separate copy of your company or a sample company and never awards real campaign progress.

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r429 and 1.10.435. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r429-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r428 · The Last Switchback

## The mountain pass and Delphi

In Battle → Tactics → Campaign, finish One Broken Horn in Orcynia and choose Take the mountain road. Bring up to four companions with Solgata. Hold either gold tile clear of enemies through a full round. After the bell rings, escort the scout to either green crest tile. Solgata and the scout must survive. Delphi closes Chapter II. Drunk has brought your supplies.

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r428 and 1.10.434. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r428-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r427 · One Broken Horn

## Orcynia

In Battle → Tactics → Campaign, finish The Lady of the Lake and choose Take the cattle road. Bring up to three companions with Solgata and Warrior. Guard the gate and defeat both captains. On round two, Warrior can ride Red Ox or fight alongside him. Victory adds Red Ox to the company.

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r427 and 1.10.433. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r427-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r426 · The Lady of the Lake

## Brocéliande

In Battle → Tactics → Campaign, finish The Supper Bell and choose Go to the lake. Lead Solgata and up to four companions. The Lady of the Lake joins as an additional guest. Cut all three thorn roots while keeping both Solgata and the Lady standing. A living stag earns six extra silver.

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Keep that original copy for older versions. Use Import save → Collection backups in this release to move your progress.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r426 and 1.10.432. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r426-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r425 · The Supper Bell

## The Supper Bell

Under Battle → Tactics → Campaign, continue to Armorica. At anchor choose Go ashore. Keep a fighter next to the cellar doors while the others deal with the raiders.

Each company recruit rolls one native technique, spell or call. The Company record lists it. Equipment goes into the real Bag, with a spare in reserve when two pieces compete for a slot. Choose a single item for each traveler in Equipment. Intimidate uses a pair of red eyes, and tapping a combat action brings the camera back to the active fighter.

Export story + collection from Collection → Backups in your old build before switching browsers, moving devices or opening the renamed file. Save that original copy. The new campaign fields are added on Continue. Older builds cannot read the new saves.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r425 and 1.10.431. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r425-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r424a · Cards in Hand

## Cards in Hand

Use Battle → Tactics → Campaign. Tap Spell or Item to choose in the action area. Innate cards cost an action. In the Bag, fit one Item per fighter. A spare weapon or armor piece swaps with the worn piece during battle. A prepared supply is spent on victory after use. Steal and Cultivate belong in Spell slots. Supplies include five Tarot treasures. Warrior draws the Tarot Stone Battle Axe in his normal rotation. Inspect a print by tapping it at the Card Reader. The combat log keeps the full roll history during battle.

This release uses the r424 campaign save format and retains the crossing from Moors Port. Export story + collection from Collection → Backups before switching browsers, moving devices or opening a renamed local file. Keep the original export.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r424a and 1.10.430. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r424a-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r424 · Out of the Harbor

## Sailing from Moors Port

Choose Battle → Tactics → Campaign. Continue with a company that defended Moors Port or complete the defense and set sail. Follow the ship out of the harbor, then inspect the route toward Armorica on the campaign globe. Your Adventure discoveries remain separate.

Use Campaign → Collection → Backups → Export story + collection before changing devices or browsers. Keep the original backup too. If you still have a matching Before departure checkpoint, include it in the transfer by exporting from the original profile.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r424 and 1.10.429. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r424-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r423 · The Veteran Company

## Campaign saves

Use Campaign → Collection → Backups → Export story + collection to move the company, album, Tavern deck and record. The new format can carry the matching Before departure checkpoint if it exists. On the original device, open r423 with access to the same browser storage before exporting. Keep your previous backup too. Changing a downloaded file's location or browser can change which local data it sees.

An older combined file can still bring a company across the sea. It does not contain the separate checkpoint from the old device. Keep a separate pre-port save if that is your only way back. Restoring the earlier story leaves the local card collection as it stands. A full combined restore replaces both story and collection.

## Server setup

The standalone client and index.html are identical. Back up accounts and world data before updating an existing server. Keep its data paths and environment settings. For a fresh installation, use Node 24.15 or a later Node 24 release. Run `npm ci`, then `npm run check` and `npm start`. The root shows server health. GET /version reports r423 and 1.10.428. Distribute index.html separately.

For a full local test, run `node local-play.cjs` in a clean copy of this package. In a separate browser profile, open the generated play-r423-PORT.html. For local practice alone, run `npm run tactics`, open its printed address and choose Battle → Multiplayer. Both players should use the same build. Campaign saves remain local.

## Previous release notes

# BattleMage v202 r422 · A Seat at the Table

Visit the Tavern on the campaign map and choose Card Battles. The bartender and a traveling gambler are always available. Recruits join the table as the story progresses. Tap a name to change opponents. Borrow the house deck or use Build deck to save twelve cards from your collection. Include at least four monsters and up to two copies of each print. Campaign → Collection → My deck also works before the story begins. A saved draft protects its cards during materialization and upgrades.

Take all four runes or defeat the last opposing creature. There are no entry fees or lost cards. The first win against each opponent earns a sealed pack for the shared collection. Only finished matches count. Back up your collection to take your record and deck with you.

From Campaign → Collection → Packs, the Card Reader can open boosters even before a new story starts. Open all handles up to 100 sealed packs at once. Any pack you draw stays sealed. The cards are credited before the reveal. Last opening shows them again without another charge.

Visit the Reader’s Tent on the campaign map. Materialize exchanges one matching spare for equipment, a spell or a supply. Two matching creature spares teach Solgata a call. One Reader call can be equipped alongside her native ability and used once per encounter. Switch learned calls under Materialize → Calls. Upgrade gear improves one equipped or bagged piece at a time. Choose any spare cards to pay one for +1, two for +2 and three for +3. Your last copy of every print stays safe. Selling an upgraded item pays its ordinary sale price. A Rune Bow materializes as a two-handed bow. Characters who equip it can take the same eight-tile shot as Hunter. The Market carries one bow.

Gear and learned calls belong to that story. The card collection belongs to the local profile. Use Export story + collection under Backups before switching devices or restoring an earlier checkpoint. An older story alone cannot restore spent cards. Keep a separate copy of your original save if you intend to play r421 again.

Visit Campaign → Collection even without starting the story. Skirmish victories and Campaign battles after the tutorial award cards and sealed packs to the same local collection. Step onto a sack for a field pickup. Skirmish gear grants a temporary bonus, while Campaign gear goes into the company bag on victory. The collection stays separate from Adventure. Use Backups to carry the collection or both the campaign and the collection to another device.

Blue tiles indicate reachable destinations, even beside an enemy. Ranged attacks hold the camera over the result. The Frost Heart mage has moved from the Guild to the school in Athens.

Adventure keeps skin, cloth, fur and leather textured at close range. Metal still catches the light. Use Automatic or Enhanced · GPU under Character sprites and keep Sprite textures on to see the new finishes. Classic Canvas and Minimum on Automatic retain their original rendering.

From Battle → Tactics, enter Campaign and open Company at the Guild to train. The campaign credits completed jobs from earlier saves. Select a cleared field site to explore with up to four companions. Return to the Guild after the seventh job for the expedition to Moors Port. Keep a save before sailing.

In solo Tactics a single damaging breach takes out an ordinary fighter. Bosses and protected story characters can have extra protection. The multiplayer protocol and Adventure balance are unchanged.

Choose Skirmish to draw a random field and mission. Read Win and Lose before pressing Begin. Tap the objective on a player turn to locate the captain, VIP, bridge or relic. Help and Pause have the complete rules and seed.

For local or private two-player Tactics, choose Battle → Multiplayer. Check the field and deployment, then select Two players. Pass & play shares the device. Create room displays the code to send to the second player. To join, enter that code and choose Join room. The host’s setup applies to both players.

Expeditions has been retired. Existing saves stay on the device. The campaign runs offline. The multiplayer rooms are for practice. Interpret is an optional online request to Suncat via the existing private Tarot event. The matching server reads only the three card IDs and generates a response with its existing configured model. No AI service is required to play.

The packaged index.html is identical to the standalone release. For a new installation use Node 24.15 or a later Node 24 release, run `npm ci`, then `npm run check`. Back up account and world files before updating an existing host. Preserve its data paths and environment.

Run `npm start` for the full server. The root remains a plain status page. GET /version reports r422 and 1.10.427. Distribute index.html separately. The ordinary online destination and the private practice room protocol are unchanged. Use matching clients for both players.

For a local full-server test, run `node local-play.cjs` in a clean copy of this package. Open the generated play-r422-PORT.html in a separate browser profile. For local practice only, run `npm run tactics`, open its printed address and use Battle → Multiplayer.

## Previous release notes

# BattleMage v202 r421 · Cards Made Real

From Campaign → Collection → Packs, the Card Reader can open boosters even before a new story starts. Open all handles up to 100 sealed packs at once. Any pack you draw stays sealed. The cards are credited before the reveal. Last opening shows them again without another charge.

Visit the Reader’s Tent on the campaign map. Materialize exchanges one matching spare for equipment, a spell or a supply. Two matching creature spares teach Solgata a call. One Reader call can be equipped alongside her native ability and used once per encounter. Switch learned calls under Materialize → Calls. Upgrade gear improves one equipped or bagged piece at a time. Choose any spare cards to pay one for +1, two for +2 and three for +3. Your last copy of every print stays safe. Selling an upgraded item pays its ordinary sale price. A Rune Bow materializes as a two-handed bow. Characters who equip it can take the same eight-tile shot as Hunter. The Market carries one bow.

Gear and learned calls belong to that story. The card collection belongs to the local profile. Use Export story + collection under Backups before switching devices or restoring an earlier checkpoint. An older story alone cannot restore spent cards. Keep a separate copy of your original save if you intend to play r420 again.

Visit Campaign → Collection even without starting the story. Skirmish victories and Campaign battles after the tutorial award cards and sealed packs to the same local collection. Step onto a sack for a field pickup. Skirmish gear grants a temporary bonus, while Campaign gear goes into the company bag on victory. The collection stays separate from Adventure. Use Backups to carry the collection or both the campaign and the collection to another device.

Blue tiles indicate reachable destinations, even beside an enemy. Ranged attacks hold the camera over the result. The Frost Heart mage has moved from the Guild to the school in Athens.

Adventure keeps skin, cloth, fur and leather textured at close range. Metal still catches the light. Use Automatic or Enhanced · GPU under Character sprites and keep Sprite textures on to see the new finishes. Classic Canvas and Minimum on Automatic retain their original rendering.

From Battle → Tactics, enter Campaign and open Company at the Guild to train. The campaign credits completed jobs from earlier saves. Select a cleared field site to explore with up to four companions. Return to the Guild after the seventh job for the expedition to Moors Port. Keep a save before sailing.

In solo Tactics a single damaging breach takes out an ordinary fighter. Bosses and protected story characters can have extra protection. The multiplayer protocol and Adventure balance are unchanged.

Choose Skirmish to draw a random field and mission. Read Win and Lose before pressing Begin. Tap the objective on a player turn to locate the captain, VIP, bridge or relic. Help and Pause have the complete rules and seed.

For local or private two-player Tactics, choose Battle → Multiplayer. Check the field and deployment, then select Two players. Pass & play shares the device. Create room displays the code to send to the second player. To join, enter that code and choose Join room. The host’s setup applies to both players.

Expeditions has been retired. Existing saves stay on the device. The campaign runs offline. The multiplayer rooms are for practice. Interpret is an optional online request to Suncat via the existing private Tarot event. The matching server reads only the three card IDs and generates a response with its existing configured model. No AI service is required to play.

The packaged index.html is identical to the standalone release. For a new installation use Node 24.15 or a later Node 24 release, run `npm ci`, then `npm run check`. Back up account and world files before updating an existing host. Preserve its data paths and environment.

Run `npm start` for the full server. The root remains a plain status page. GET /version reports r421 and 1.10.426. Distribute index.html separately. The ordinary online destination and the private practice room protocol are unchanged. Use matching clients for both players.

For a local full-server test, run `node local-play.cjs` in a clean copy of this package. Open the generated play-r421-PORT.html in a separate browser profile. For local practice only, run `npm run tactics`, open its printed address and use Battle → Multiplayer.

## Previous release notes

# BattleMage v202 r420 · The Spoils of Battle

Visit Campaign → Collection even without starting the story. Skirmish victories and Campaign battles after the tutorial award cards and sealed packs to the same local collection. Step onto a sack for a field pickup. Skirmish gear grants a temporary bonus, while Campaign gear goes into the company bag on victory. The collection stays separate from Adventure. Use Backups to carry the collection or both the campaign and the collection to another device.

Blue tiles indicate reachable destinations, even beside an enemy. Ranged attacks hold the camera over the result. The Frost Heart mage has moved from the Guild to the school in Athens.

Adventure keeps skin, cloth, fur and leather textured at close range. Metal still catches the light. Use Automatic or Enhanced · GPU under Character sprites and keep Sprite textures on to see the new finishes. Classic Canvas and Minimum on Automatic retain their original rendering.

From Battle → Tactics, enter Campaign and open Company at the Guild to train. The campaign credits completed jobs from earlier saves. Select a cleared field site to explore with up to four companions. Return to the Guild after the seventh job for the expedition to Moors Port. Keep a save before sailing.

In solo Tactics a single damaging breach takes out an ordinary fighter. Bosses and protected story characters can have extra protection. The multiplayer protocol and Adventure balance are unchanged.

Choose Skirmish to draw a random field and mission. Read Win and Lose before pressing Begin. Tap the objective on a player turn to locate the captain, VIP, bridge or relic. Help and Pause have the complete rules and seed.

For local or private two-player Tactics, choose Battle → Multiplayer. Check the field and deployment, then select Two players. Pass & play shares the device. Create room displays the code to send to the second player. To join, enter that code and choose Join room. The host’s setup applies to both players.

Expeditions has been retired. Existing saves stay on the device. The campaign runs offline. The multiplayer rooms are for practice. Interpret is an optional online request to Suncat via the existing private Tarot event. The matching server reads only the three card IDs and generates a response with its existing configured model. No AI service is required to play.

The packaged index.html is identical to the standalone release. For a new installation use Node 24.15 or a later Node 24 release, run `npm ci`, then `npm run check`. Back up account and world files before updating an existing host. Preserve its data paths and environment.

Run `npm start` for the full server. The root remains a plain status page. GET /version reports r420 and 1.10.425. Distribute index.html separately. The ordinary online destination and the private practice room protocol are unchanged. Use matching clients for both players.

For a local full-server test, run `node local-play.cjs` in a clean copy of this package. Open the generated play-r420-PORT.html in a separate browser profile. For local practice only, run `npm run tactics`, open its printed address and use Battle → Multiplayer.

## Previous release notes

# BattleMage v202 r419 · Cloth and Steel

Adventure keeps skin, cloth, fur and leather textured at close range. Metal still catches the light. Use Automatic or Enhanced · GPU under Character sprites and keep Sprite textures on to see the new finishes. Classic Canvas and Minimum on Automatic retain their original rendering.

From Battle → Tactics, enter Campaign and open Company at the Guild to train. The campaign credits completed jobs from earlier saves. Select a cleared field site to explore with up to four companions. Return to the Guild after the seventh job for the expedition to Moors Port. Keep a save before sailing.

In solo Tactics a single damaging breach takes out an ordinary fighter. Bosses and protected story characters can have extra protection. The multiplayer protocol and Adventure balance are unchanged.

Choose Skirmish to draw a random field and mission. Read Win and Lose before pressing Begin. Tap the objective on a player turn to locate the captain, VIP, bridge or relic. Help and Pause have the complete rules and seed.

For local or private two-player Tactics, choose Battle → Multiplayer. Check the field and deployment, then select Two players. Pass & play shares the device. Create room displays the code to send to the second player. To join, enter that code and choose Join room. The host’s setup applies to both players.

Expeditions has been retired. Existing saves stay on the device. The campaign runs offline. The multiplayer rooms are for practice. Interpret is an optional online request to Suncat via the existing private Tarot event. The matching server reads only the three card IDs and generates a response with its existing configured model. No AI service is required to play.

The packaged index.html is identical to the standalone release. For a new installation use Node 24.15 or a later Node 24 release, run `npm ci`, then `npm run check`. Back up account and world files before updating an existing host. Preserve its data paths and environment.

Run `npm start` for the full server. The root remains a plain status page. GET /version reports r419 and 1.10.424. Distribute index.html separately. The ordinary online destination and the private practice room protocol are unchanged. Use matching clients for both players.

For a local full-server test, run `node local-play.cjs` in a clean copy of this package. Open the generated play-r419-PORT.html in a separate browser profile. For local practice only, run `npm run tactics`, open its printed address and use Battle → Multiplayer.

## Previous release notes

# BattleMage v202 r418 · The Open Road

From Battle → Tactics, enter Campaign and open Company at the Guild to train. The campaign credits completed jobs from earlier saves. Select a cleared field site to explore with up to four companions. Return to the Guild after the seventh job for the expedition to Moors Port. Keep a save before sailing.

In solo Tactics a single damaging breach takes out an ordinary fighter. Bosses and protected story characters can have extra protection. The multiplayer protocol and Adventure balance are unchanged.

Choose Skirmish to draw a random field and mission. Read Win and Lose before pressing Begin. Tap the objective on a player turn to locate the captain, VIP, bridge or relic. Help and Pause have the complete rules and seed.

For local or private two-player Tactics, choose Battle → Multiplayer. Check the field and deployment, then select Two players. Pass & play shares the device. Create room displays the code to send to the second player. To join, enter that code and choose Join room. The host’s setup applies to both players.

Expeditions has been retired. Existing saves stay on the device. The campaign runs offline. The multiplayer rooms are for practice. Interpret is an optional online request to Suncat via the existing private Tarot event. The matching server reads only the three card IDs and generates a response with its existing configured model. No AI service is required to play.

The packaged index.html is identical to the standalone release. For a new installation use Node 24.15 or a later Node 24 release, run `npm ci`, then `npm run check`. Back up account and world files before updating an existing host. Preserve its data paths and environment.

Run `npm start` for the full server. The root remains a plain status page. GET /version reports r418 and 1.10.423. Distribute index.html separately. The ordinary online destination and the private practice room protocol are unchanged. Use matching clients for both players.

For a local full-server test, run `node local-play.cjs` in a clean copy of this package. Open the generated play-r418-PORT.html in a separate browser profile. For local practice only, run `npm run tactics`, open its printed address and use Battle → Multiplayer.

## Previous release notes

# BattleMage v202 r417 · The Reader’s Tent

In Battle → Tactics, select the folded 3D Campaign map. Five sites are open on the first map. Visit the Reader’s Tent east of the Guild to view the three cards from your opening reading. Leave returns you to the same spot on the map. Dancer introduces herself as clerk once per save. Choose Log at the Guild for replays. The Chapel heals wounded companions for free. The Market trades gear, spells and supplies from a shared bag. Company lets you swap equipment away from the shop. At the Travelers’ Guild ask Queen for Bounty, Log or Company. Tap a parchment on the bounty board to inspect the posted contract. Dancer takes the desk once recruited. Visit the Tavern for supper and An Unwanted Suitor. The Market equipment shop fits every traveler and opens To Catch a Thief. The two local adventures still count toward the seven recruits. Story exports from r406 through r416 are supported. Export your story before loading a sample.

Sixteen Tarot printings return in Card Battle, including Warrior. Existing Rune and I Ching cards retain their original keys.

Choose Skirmish to draw a random field and mission. Read Win and Lose before pressing Begin. Tap the objective on a player turn to locate the captain, VIP, bridge or relic. Help and Pause have the complete rules and seed.

For local or private two-player Tactics, choose Battle → Multiplayer. Check the field and deployment, then select Two players. Pass & play shares the device. Create room displays the code to send to the second player. To join, enter that code and choose Join room. The host’s setup applies to both players.

Expeditions has been retired. Existing saves stay on the device. The campaign runs offline. The multiplayer rooms are for practice. Interpret is an optional online request to Suncat via the existing private Tarot event. The matching server reads only the three card IDs and generates a response with its existing configured model. No AI service is required to play.

The packaged index.html is identical to the standalone release. For a new installation use Node 24.15 or a later Node 24 release, run `npm ci`, then `npm run check`. Back up account and world files before updating an existing host. Preserve its data paths and environment.

Run `npm start` for the full server. The root remains a plain status page. GET /version reports r417 and 1.10.422. Distribute index.html separately. The ordinary online destination and the private practice room protocol are unchanged. Use matching clients for both players.

For a local full-server test, run `node local-play.cjs` in a clean copy of this package. Open the generated play-r417-PORT.html in a separate browser profile. For local practice only, run `npm run tactics`, open its printed address and use Battle → Multiplayer.

## Previous release notes

# BattleMage v202 r416 · The Company Bag

In Battle → Tactics, select the folded 3D Campaign map. Four sites are open on the first map. The Chapel heals wounded companions for free. The Market trades gear, spells and supplies from a shared bag. Company lets you swap equipment away from the shop. At the Travelers’ Guild ask Queen for Bounty, Log or Company. Tap a parchment on the bounty board to inspect the posted contract. Dancer takes the desk once recruited. Visit the Tavern for supper and An Unwanted Suitor. The Market equipment shop fits every traveler and opens To Catch a Thief. The two local adventures still count toward the seven recruits. Story exports from r406 through r415b are supported. Export your story before loading a sample.

Sixteen Tarot printings return in Card Battle, including Warrior. Existing Rune and I Ching cards retain their original keys.

Choose Skirmish to draw a random field and mission. Read Win and Lose before pressing Begin. Tap the objective on a player turn to locate the captain, VIP, bridge or relic. Help and Pause have the complete rules and seed.

For local or private two-player Tactics, choose Battle → Multiplayer. Check the field and deployment, then select Two players. Pass & play shares the device. Create room displays the code to send to the second player. To join, enter that code and choose Join room. The host’s setup applies to both players.

Expeditions has been retired. Existing saves stay on the device. The campaign runs offline. The multiplayer rooms are for practice. Interpret is an optional online request to Suncat via the existing private Tarot event. The matching server reads only the three card IDs and generates a response with its existing configured model. No AI service is required to play.

The packaged index.html is identical to the standalone release. For a new installation use Node 24.15 or a later Node 24 release, run `npm ci`, then `npm run check`. Back up account and world files before updating an existing host. Preserve its data paths and environment.

Run `npm start` for the full server. The root remains a plain status page. GET /version reports r416 and 1.10.421. Distribute index.html separately. The ordinary online destination and the private practice room protocol are unchanged. Use matching clients for both players.

For a local full-server test, run `node local-play.cjs` in a clean copy of this package. Open the generated play-r416-PORT.html in a separate browser profile. For local practice only, run `npm run tactics`, open its printed address and use Battle → Multiplayer.

## Previous release notes

# BattleMage v202 r415b · Ink and Parchment

In Battle → Tactics, select the folded 3D Campaign map. Three sites are open on the first map. At the Travelers’ Guild ask Queen for Bounty, Log or Company. Tap a parchment on the bounty board to inspect the posted contract. Dancer takes the desk once recruited. Visit the Tavern for supper and An Unwanted Suitor. The Market equipment shop fits every traveler and opens To Catch a Thief. The two local adventures still count toward the seven recruits. Story exports from r406 through r415 are supported. Export your story before loading a sample.

Choose Skirmish to draw a random field and mission. Read Win and Lose before pressing Begin. Tap the objective on a player turn to locate the captain, VIP, bridge or relic. Help and Pause have the complete rules and seed.

For local or private two-player Tactics, choose Battle → Multiplayer. Check the field and deployment, then select Two players. Pass & play shares the device. Create room displays the code to send to the second player. To join, enter that code and choose Join room. The host’s setup applies to both players.

Expeditions has been retired. Existing saves stay on the device. The campaign runs offline. The multiplayer rooms are for practice. Interpret is an optional online request to Suncat via the existing private Tarot event. The matching server reads only the three card IDs and generates a response with its existing configured model. No AI service is required to play.

The packaged index.html is identical to the standalone release. For a new installation use Node 24.15 or a later Node 24 release, run `npm ci`, then `npm run check`. Back up account and world files before updating an existing host. Preserve its data paths and environment.

Run `npm start` for the full server. The root remains a plain status page. GET /version reports r415b and 1.10.420. Distribute index.html separately. The ordinary online destination and the private practice room protocol are unchanged. Use matching clients for both players.

For a local full-server test, run `node local-play.cjs` in a clean copy of this package. Open the generated play-r415b-PORT.html in a separate browser profile. For local practice only, run `npm run tactics`, open its printed address and use Battle → Multiplayer.

## Previous release notes

# BattleMage v202 r415 · Behind the Counter

In Battle → Tactics, select Campaign. Three sites are open on the first map. At the Travelers’ Guild ask Queen for Bounty, Log or Company. Dancer takes the desk once recruited. Visit the Tavern for supper and An Unwanted Suitor. The Market equipment shop fits every traveler and opens To Catch a Thief. The two local adventures still count toward the seven recruits. Story exports from r406 through r414 are supported. Export your story before loading a sample.

Choose Skirmish to draw a random field and mission. Read Win and Lose before pressing Begin. Tap the objective on a player turn to locate the captain, VIP, bridge or relic. Help and Pause have the complete rules and seed.

For local or private two-player Tactics, choose Battle → Multiplayer. Check the field and deployment, then select Two players. Pass & play shares the device. Create room displays the code to send to the second player. To join, enter that code and choose Join room. The host’s setup applies to both players.

Expeditions has been retired. Existing saves stay on the device. The campaign runs offline. The multiplayer rooms are for practice. Interpret is an optional online request to Suncat via the existing private Tarot event. The matching server reads only the three card IDs and generates a response with its existing configured model. No AI service is required to play.

The packaged index.html is identical to the standalone release. For a new installation use Node 24.15 or a later Node 24 release, run `npm ci`, then `npm run check`. Back up account and world files before updating an existing host. Preserve its data paths and environment.

Run `npm start` for the full server. The root remains a plain status page. GET /version reports r415 and 1.10.419. Distribute index.html separately. The ordinary online destination and the private practice room protocol are unchanged. Use matching clients for both players.

For a local full-server test, run `node local-play.cjs` in a clean copy of this package. Open the generated play-r415-PORT.html in a separate browser profile. For local practice only, run `npm run tactics`, open its printed address and use Battle → Multiplayer.

## Previous release notes

# BattleMage v202 r414 · The Traveling Company

Battle → Tactics offers Skirmish and Campaign. Skirmish starts a new fight immediately. Open the match settings or terrain guide for the seed and objective. This mode supports clearing the field and defeating the opposing captain.

For local or private two-player Tactics, choose Battle → Multiplayer. Check the field and deployment, then select Two players. Pass & play shares the device. Create room displays the code to send to the second player. To join, enter that code and choose Join room. The host’s setup applies to both players.

Open Battle → Tactics → Campaign. Tap Travelers’ Guild, then Notices. Accept a commission to reveal its road. Tap the new marker to travel. Start a new story for the shuffled opening Tarot reading. Existing readings are preserved. Adjust Voices under Pause. Story saves from r406 through r413 remain compatible.

Expeditions has been retired. Existing saves stay on the device. The campaign runs offline. The multiplayer rooms are for practice. Interpret is an optional online request to Suncat via the existing private Tarot event. The matching server reads only the three card IDs and generates a response with its existing configured model. No AI service is required to play.

The packaged index.html is identical to the standalone release. For a new installation use Node 24.15 or a later Node 24 release, run `npm ci`, then `npm run check`. Back up account and world files before updating an existing host. Preserve its data paths and environment.

Run `npm start` for the full server. The root remains a plain status page. GET /version reports r414 and 1.10.418. Distribute index.html separately. The ordinary online destination and the private practice room protocol are unchanged. Use matching clients for both players.

For a local full-server test, run `node local-play.cjs` in a clean copy of this package. Open the generated play-r414-PORT.html in a separate browser profile. For local practice only, run `npm run tactics`, open its printed address and use Battle → Multiplayer.

## Previous release notes

# BattleMage v202 r413 · When to Come Looking

Open Battle → Tactics → Campaign. Tap Travelers’ Guild, then Notices. Accept a commission to reveal its road. Tap the new marker to travel. Start a new story for the shuffled opening Tarot reading. Existing readings are preserved. Adjust Voices under Pause. Story saves from r406 through r412 remain compatible.

Expeditions has been retired. Existing saves stay on the device. The campaign runs offline. The multiplayer rooms are for practice. Interpret is an optional online request to Suncat via the existing private Tarot event. The matching server reads only the three card IDs and generates a response with its existing configured model. No AI service is required to play.

The packaged index.html is identical to the standalone release. For a new installation use Node 24.15 or a later Node 24 release, run `npm ci`, then `npm run check`. Back up account and world files before updating an existing host. Preserve its data paths and environment.

Run `npm start` for the full server. The root remains a plain status page. GET /version reports r413 and 1.10.417. Distribute index.html separately. The ordinary online destination and the private practice room protocol are unchanged. Use matching clients for both players.

For a local full-server test, run `node local-play.cjs` in a clean copy of this package. Open the generated play-r413-PORT.html in a separate browser profile. For local practice only, run `npm run tactics` and follow the two-player instructions below.

## Previous release notes

# BattleMage v202 r412 · When to Come Looking

Open Battle → Tactics → Campaign. Tap a destination for a commission or the Travelers’ Guild for services and saves. Start a new story for the shuffled opening Tarot reading. Existing readings are preserved. Adjust Voices under Pause. Story saves from r406 through r411 remain compatible.

Expeditions has been retired. Existing saves stay on the device. The campaign runs offline. The multiplayer rooms are for practice.

The packaged index.html is identical to the standalone release. For a new installation use Node 24.15 or a later Node 24 release, run `npm ci`, then `npm run check`. Back up account and world files before updating an existing host. Preserve its data paths and environment.

Run `npm start` for the full server. The root remains a plain status page. GET /version reports r412 and 1.10.416. Distribute index.html separately. The ordinary online destination and the private practice room protocol are unchanged. Use matching clients for both players.

For a local full-server test, run `node local-play.cjs` in a clean copy of this package. Open the generated play-r412-PORT.html in a separate browser profile. For local practice only, run `npm run tactics` and follow the two-player instructions below.

## Previous release notes

# BattleMage v202 r411 · When to Come Looking

Open Battle → Tactics → Campaign. Tap a destination for a commission or the Travelers’ Guild for services and saves. The narrator uses the local Workshop baritone. Adjust Voices under Pause. Story saves from r406 through r410 remain compatible.

Expeditions has been retired. Existing saves stay on the device. The campaign runs offline. The multiplayer rooms are for practice.

The packaged index.html is identical to the standalone release. For a new installation use Node 24.15 or a later Node 24 release, run `npm ci`, then `npm run check`. Back up account and world files before updating an existing host. Preserve its data paths and environment.

Run `npm start` for the full server. The root remains a plain status page. GET /version reports r411 and 1.10.415. Distribute index.html separately. The ordinary online destination and the private practice room protocol are unchanged. Use matching clients for both players.

For a local full-server test, run `node local-play.cjs` in a clean copy of this package. Open the generated play-r411-PORT.html in a separate browser profile. For local practice only, run `npm run tactics` and follow the two-player instructions below.

## Previous release notes

# BattleMage v202 r410 · When to Come Looking

Open Battle → Tactics → Campaign. Tap a destination for a commission or the Travelers’ Guild for services and saves. The relief map follows the Moors and Tintagel. Story scenes now use the game’s own character models. Prior story checkpoints from r406 through r409 remain compatible.

Expeditions has been retired. Existing saves stay on the device. The campaign runs offline. The multiplayer rooms are for practice.

The packaged index.html is identical to the standalone release. For a new installation use Node 24.15 or a later Node 24 release, run `npm ci`, then `npm run check`. Back up account and world files before updating an existing host. Preserve its data paths and environment.

Run `npm start` for the full server. The root remains a plain status page. GET /version reports r410 and 1.10.414. Distribute index.html separately. The ordinary online destination and the private practice room protocol are unchanged. Use matching clients for both players.

For a local full-server test, run `node local-play.cjs` in a clean copy of this package. Open the generated play-r410-PORT.html in a separate browser profile. For local practice only, run `npm run tactics` and follow the two-player instructions below.

## Previous release notes

# BattleMage v202 r409 · When to Come Looking

Open Battle → Tactics → Campaign. Tap a destination for a commission or the Travelers’ Guild for services and saves. r409 adds spoken scenes with Serenade, a perspective card reading, Hunter’s bow on Attack and subtler movement tiles. All campaign checkpoints from r406 through r408 remain compatible.

The saves for When to Come Looking and Expeditions remain separate and local. Ashen Road remains retired. Its previous save stays separate. The campaign runs offline. The multiplayer rooms are for practice.

The packaged index.html is identical to the standalone release. For a new installation use Node 24.15 or a later Node 24 release, run `npm ci`, then `npm run check`. Back up account and world files before updating an existing host. Preserve its data paths and environment.

Run `npm start` for the full server. The root remains a plain status page. GET /version reports r409 and 1.10.413. Distribute index.html separately. The ordinary online destination and the private practice room protocol are unchanged. Use matching clients for both players.

For a local full-server test, run `node local-play.cjs` in a clean copy of this package. Open the generated play-r409-PORT.html in a separate browser profile. For local practice only, run `npm run tactics` and follow the two-player instructions below.

## Previous release notes

# BattleMage v202 r408 · When to Come Looking

Open Battle → Tactics → Campaign. TC07 makes all seven commissions available after the opening battle. The Ward Stone and Seven Names each have two battles with a checkpoint between them. Return to the oak with Mage or Priest to add them to the guild.

The saves for When to Come Looking and Expeditions remain separate and local. Ashen Road remains retired. Its previous save stays separate. The campaign runs offline. The multiplayer rooms are for practice.

The packaged index.html is identical to the standalone release. For a new installation use Node 24.15 or a later Node 24 release, run `npm ci`, then `npm run check`. Back up account and world files before updating an existing host. Preserve its data paths and environment.

Run `npm start` for the full server. The root remains a plain status page. GET /version reports r408 and 1.10.412. Distribute index.html separately. The ordinary online destination and the private practice room protocol are unchanged. Use matching clients for both players.

For a local full-server test, run `node local-play.cjs` in a clean copy of this package. Open the generated play-r408-PORT.html in a separate browser profile. For local practice only, run `npm run tactics` and follow the two-player instructions below.

## Previous release notes

# BattleMage v202 r407 · When to Come Looking

Open Battle → Tactics → Campaign. In TC06, the Travelers’ Guild offers five commissions in any order after the opening battle. Take An Unwanted Suitor, Goblins on the Road, To Catch a Thief, A Knight’s Duty or The Monster Den. The Ward Stone and Seven Names appear as previews only.

The saves for When to Come Looking and Expeditions remain separate and local. Ashen Road remains retired. Its previous save stays separate. The campaign runs offline. The multiplayer rooms are for practice.

The packaged index.html is identical to the standalone release. For a new installation use Node 24.15 or a later Node 24 release, run `npm ci`, then `npm run check`. Back up account and world files before updating an existing host. Preserve its data paths and environment.

Run `npm start` for the full server. The root remains a plain status page. GET /version reports r407 and 1.10.411. Distribute index.html separately. The ordinary online destination and the private practice room protocol are unchanged. Use matching clients for both players.

For a local full-server test, run `node local-play.cjs` in a clean copy of this package. Open the generated play-r407-PORT.html in a separate browser profile. For local practice only, run `npm run tactics` and follow the two-player instructions below.

## Previous release notes

# BattleMage v202 r406 · When to Come Looking

Open Battle → Tactics → Campaign. This release covers the opening on the Moors through Hunter's return to the Travelers’ Guild. Campaign has a separate local save and can be played offline. The Ashen Road campaign is retired. Its old progress stays in its own save slot and is not converted. Expeditions, practice and two-player battles remain available.

The packaged index.html is identical to the standalone release. For a new installation use Node 24.15 or a later Node 24 release, run `npm ci`, then `npm run check`. Back up account and world files before updating an existing host. Preserve its data paths and environment.

Run `npm start` for the full server. The root remains a plain status page. GET /version reports r406 and 1.10.410. Distribute index.html separately. The ordinary online destination and the private practice room protocol are unchanged. Use matching clients for both players.

For a local full-server test, run `node local-play.cjs` in a clean copy of this package. Open the generated play-r406-PORT.html in a separate browser profile. For local practice only, run `npm run tactics` and follow the two-player instructions below.

## Previous release notes

# BattleMage v202 r405 · Expeditions

Use Node 24.15 or a later Node 24 release and run `npm ci` then `npm run check`. The normal server command is `npm start`. Preserve existing account and world data separately. Version 1.10.409 adds private Tactics rooms on /tactics414. The release index.html is the same as the standalone and keeps the existing online destination. Normal online rooms need a matching deployment.

## Two players

For one screen, open index.html → Battle → Tactics → Two players → Pass & play. For two browser profiles on one computer, run `npm run tactics`. To play on two devices on your trusted home Wi-Fi, run `npm run tactics -- --lan`. If the host has several network adapters, use `npm run tactics -- --lan --address=192.168.1.25` with your computer’s actual private IPv4 address. Both players open the exact address printed by the command. One chooses Create room and the other joins using the eight-character code. Both players keep that page open. Standard objectives only. The host chooses the teams and board. Players control opposite sides. Press Ctrl+C to close the listener.

This optional launcher uses plain local HTTP on port 3015 (override with BM_LOCAL_PORT). Keep it on a trusted network. Do not forward the port or expose it to the internet. It serves a practice page and an in-memory room relay. It does not run the Adventure server. Use the standalone game for your ongoing personal saves. When testing the full server locally, `node local-play.cjs` makes a local client in a clean directory and keeps its data separate.

## Historical release notes

Older versions described below had local-only Tactics.

# BattleMage v202 r404l · Tactics

In local Tactics, the two optional sets affect the starting draw for both sides. Units keep all innate actions and summons. Existing online Card Battles use the same transport and server catalogs as r404j. The server identifies this client as r404l and reports version 1.10.408. Tactics remains local.

In a clean folder with Node 24.15 or a later Node 24 release, run npm ci and npm run check. Run node local-play.cjs to prepare a loopback client with its own data folder. Open the generated play-r404l file after startup. The regular index.html preserves the existing online destination. Use npm start for normal server startup. Preserve account and world data separately when updating an existing installation.

Earlier notes follow.

# BattleMage v202 r404j · Runes and Changes

Server 1.10.406 ships with the matching client, card records, spell and equipment profiles and Battle Oracle symbols for 40 Runestones cards and 64 I Ching cards. Both players should use r404j. Earlier clients do not understand the new table decisions.

Run npm ci and npm run check in a fresh directory with Node 24.15 or newer in the 24 series. Use node local-play.cjs for a separate loopback game. Production startup is npm start. Preserve the data paths, environment, identity store and saves of an existing installation. Check /version for r404j. Avoid unpacking over a running installation.

The two new sets are available in Battle → Card Battles. Online challenges continue to use the players’ custom Adventure decks. No special key is required to play the cards offline or draw a reading in the Tarot menu.

The following sections are historical release notes and deployment guidance.

# BattleMage v202 r404i · Stone Country

This release includes the full index.html, the Node server, the world data, the lockfile and a loopback launcher. The HTML is identical to the standalone release. Socket.IO 4.8.4 is included in the client. The game no longer needs a separate Socket.IO CDN request.

## Run locally

Use a fresh directory and Node 24.15 or later in the Node 24 series. The package was tested with Node 24.24.0. Run `npm ci`, `npm run check` and `node local-play.cjs`. Open the generated play-r404i-PORT.html in a separate browser profile. The launcher checks the index hash, binds only to loopback and stores test data under local-play-data. Set BM_LOCAL_PORT to choose a different port. Stop with Ctrl+C and wait for the save confirmation. The standalone HTML retains the normal online destination.

## Rollout notes

- Back up your current save and persistent server files first. Preserve your existing environment variables and mounts, including SUNCAT_MEMORY_FILE, SUNCAT_AUTH_FILE and BM_ONLINE_FILE. Make sure these files are on durable storage. Use a single writer per save directory.
- Install the lockfile with `npm ci`. Run `npm start` on the host. Check `GET /version` for clientRevision r404i, serverVersion 1.10.405 and transportVersion 4.8.4. The root remains a server status page. Continue distributing the HTML as before.
- Allow at least 10 seconds after SIGTERM or SIGINT. An unconfirmed save exits with an error. Forced termination and ephemeral storage can still lose changes.
- The supported @google/genai client handles Suncat model calls. Existing model choices, credential variables, budget checks, memory vectors and the game's tool loop stay in place. A configured account with access to the selected models is required for live generation. Avoid putting API keys into HTML. The optional Studio REST integration and the pinned Dragonflight renderer are unchanged.
- Test a live journal request, a short private chat, two actual devices and a restart on staging before taking traffic. Local checks used simulated AI responses. Regional bosses, loot and climate are still personal Adventure state.
- For rollback restore the old package, lockfile and corresponding data backup together. Keep any newer saves separately.

The older notes below describe previous releases. Follow the startup and compatibility directions above for r404i.

---

# BattleMage v202 r404h · Stone Country

index.html is identical to the standalone release. The world server
loads the Budj Bim map including the Lava Caves and the relief at the
craters. It registers the five additional equipment IDs.

The Adventure client handles services, local jobs, climate, encounters,
new fire spells, cooldowns and rare drops. These are personal events.
The server has no shared boss or authoritative loot for these events.
Test live multiplayer behavior separately before rolling out.

Back up saves before testing. Extract to a fresh directory. Use Node 24
and run `npm ci`, `npm run check`, then `node local-play.cjs`. Open the
generated play-r404h-PORT.html in a separate browser profile. The launcher
checks the original client's fingerprint before creating the local copy.
The previous release notes follow.

---

# BattleMage v202 r404g · The Southern Lights

The package includes the standalone client as index.html. The server
loads the polar cabin, the Aurora Caverns terrain and the stonework at
the northern entrances. It registers four pieces of gear and Ice Bolt
as a projectile for the existing multiplayer combat system.

The personal adventure runs on the client. Cold, the cabin's stories,
the polar creatures, Ice Bolt's splash and freeze effects, quests and
rewards are not synchronized by this update. Ice Shield uses the same
private adventures as Earth Shield. The server does not enforce these
unlocks or coordinate a shared encounter. No live migration was run.

Back up saves before testing. Extract to a fresh directory. Use Node 24
and run `npm ci`, `npm run check`, then `node local-play.cjs`. Open the
generated play-r404g-PORT.html in a separate browser profile. The launcher
checks the original client's fingerprint before creating the local copy.
The previous release notes follow.

---

# BattleMage v202 r404f · The Walls of Uruk

The standalone HTML is included as index.html. This server registers 18
new room layouts, including both levels of the bridge in Apsu. The
adventure client runs the city, encounters, enemies, gates and rewards
per save. Do not rely on the server to enforce personal unlocks, prevent
cheating or synchronize a party's story. No server migration was run.

Back up your saves. Extract to a fresh directory. Use Node 24 and run
`npm ci`, `npm run check`, then `node local-play.cjs`. Open the generated
play-r404f-PORT.html in a separate browser profile. The launcher verifies
the original client fingerprint and directs this copy to your local
server. Earlier release notes follow.

---

# BattleMage v202 r404e · Children of the Nile

This distribution includes the standalone adventure client as index.html.
The server shares the new equipment definitions, courtyard walls and four
Nile and desert interiors. Individual jobs, crew wages, boss encounters
and chest flags remain part of the player's adventure save. No deployment,
online co-op story synchronization or persistent server migration is included.

Back up your saves. Extract to a fresh directory. Use Node 24 and run
`npm ci`, `npm run check`, then `node local-play.cjs`. Open the generated
play-r404e-PORT.html in a separate profile. The local launcher points the
copy at your local server and checks the original client fingerprint.
Earlier notes follow.

---

# BattleMage v202 r404d · The Red Pyramid

Travel east from Ger into Deshret. Go north from the Great Dunes sign
(65,55) to the Witch Queen’s Red Pyramid (65,40). Return travel,
quest directions, field encounters and the server map have moved too.
Back up your saves. Test locally in a fresh directory with Node 24,
npm ci, npm run check and node local-play.cjs. Open the generated file.
The previous release notes below describe the earlier build.

---

# BattleMage v202 r404c · The Road to Ibu

Use Safi’s line at Tingis in Ger (39, 79) to sail to Ibu. From Captain
Safi on Ibu’s quay you can travel to the central forest. Back up your
save before changing files. The new content uses the adventure client.

The included index.html is identical to the standalone release. The
server logic and original world data are unchanged from r404b. For a
local check use Node 24, run `npm ci`, `npm run check`, then
`node local-play.cjs` and open the generated local play file. Local test
data is created separately in local-play-data. Keep it out of releases.
The local probe covered two client connections. Online state sharing,
live AI calls and hosted deployment have not been tested for this pass.

## Earlier releases

---

# BattleMage v202 r404b · The Combat Chronicle

Use the keyboard button to chat. Filters changes the live log. Tap an
entry in History → Battle for the rolls. Ward feedback is in Settings →
Display. The game keeps your filters on this device and the latest
2,000 entries for this session. Back up your save before changing files.

The standalone matches index.html. Server logic and world data match r404a.
Use Node 24, npm ci, npm run check and node local-play.cjs for local testing.

## Earlier releases

---

# BattleMage v202 r404a · The Art of Conversation

Voice playback waits at the edge of a page. Tap the text to continue.
Use the back arrow to hear an earlier page. Routine counters have shorter
exchanges, and financial records are silent. Quest choices still require
your answer. Back up your save before changing local files or ports.

The standalone matches index.html. Server logic and world data match r404.
Use Node 24, npm ci, npm run check and node local-play.cjs for local testing.

## Earlier releases

---

# BattleMage / Runestones Online v202 r404 · The Quay Purse

In private Adventure, try the counter on map 2203 (86, 34) or 2442 (27, 50). Ask about Public works and open the Quay treasury. Look for a red purse at the collector’s belt, then check the receipts at dawn. A repair can use 1 silver from the treasury and 1 from the shop. A visitor can petition. Only the current elected warden can approve or hold spending directly.

This change covers the Pearl and Bell landings. Their treasuries start empty. Older shifts incur no back payments. Export a backup first and keep the original until you have checked your character. A new local filename, port, device or browser can use different storage.

Use Node 24. Run `npm ci` and `npm run check`. For a local game use `node local-play.cjs`. For a configured server use `npm start`. Keep player data and credentials outside this directory. The server logic and world data match r403.

## Earlier releases

---

# BattleMage / Runestones Online v202 r403 · Many Hands

In private Adventure, meet Marit Bell on the Southern Ice (map 2442). Spend a few seconds near the counter at (27, 50) to get the local work underway. When a project needs the same person as the shop, ask Marit about tomorrow’s shift. Look for the mallet at the worksite or the extra meal for sale. Work and wages depend on the people and supplies still there. These rules cover the Bell and Pearl households.

At the Guild, follow the contracts to the left of Cherry. Look between the east windows for the map and arms. The tankard and roast mark the bar. Tap an ally and select a skill, item or effect for details. In Southern Lochlann, examine Yggdrasil at (24, 66) for the stairs or Stillwater.

Export a backup before switching builds. A different HTML filename, browser, device or port can use separate storage. Keep the original save until you have checked your character in the new build.

Use Node 24. Run `npm ci` and `npm run check`. Use `node local-play.cjs` for loopback play or `npm start` for a configured server. Keep credentials and player data outside this directory. This bundle updates the client. Server rules and base world data match r402.

## Earlier releases

---

# BattleMage / Runestones Online v202 r402 · The Empty Shift

Look for Shaa Pearl mending nets in the Western Rain Highlands, map 2203 at (86, 32). Return after two nights and check the counter at (86, 34) before 17:00. If there is work, you can pack a crate for 3 silver. Meet Ayla at the fire to recommend her for the vacancy. After Shaa leaves the next workplace, ask about the last hire to pick up her trail.

This private Adventure update also follows Aruah Bell on the Southern Ice, map 2442 at (27, 51). These are two trial routes. Work depends on local cash, supplies and the people who stay behind. Existing jobs keep their destinations. On an older 2203 save ask about new work once the original contract has ended.

Export a backup before opening an older save. Keep a separate copy of the original, especially if changing browser, device, port or local HTML filename. Use the existing save transfer controls if storage is separate.

Use Node 24. Run `npm ci` and `npm run check`. For loopback play run `node local-play.cjs`. Use `npm start` for a configured server. Keep player data and credentials outside this directory. The server logic and world data are unchanged from r401. The new family routines run in private Adventure.

## Earlier releases

---

# BattleMage / Runestones Online v202 r401 · Nine Branches

This build combines r397 through r401. In private Adventure, examine the stone at Southern Lochlann (24, 66), southwest of Murias, and choose **Climb the Tree**. The gold stairs lead to EAGLE. The nine barred rooms are optional. The old puzzle locks have retired. Stillwater remains accessible at the stone.

Board at the canopy (15, 8). The helm is at (8, 4). Set a course, steer toward the ring, land and disembark. The field launch is just east of the landing. The first floor's blind gate at (6, 22) sends you through on foot. The return gate is at (50, 49).

Open **Player → Allies** for your roster, or tap a fighter portrait in Adventure. Ask a smith what is available today. A reserved weapon needs its owner and a bare workshop needs a delivery.

Export a backup before importing an older save. Keep the original copy, especially when switching browsers, devices, ports or local HTML filenames. The climb converts old saves on load. Use the existing save transfer controls when storage is separate.

Use Node 24. Run `npm ci`, then `npm run check`. For loopback play run `node local-play.cjs`. For a configured server run `npm start`. Keep credentials and player saves outside this directory. The server logic and world data match r396a. The new private routes do not support shared expeditions.

## Earlier releases

---

# BattleMage / Runestones Online v202 r396a · The Northern Stone

The route map and jobs hang on the back wall beside Cherry. The arms rack is beside the notices. Read the Guild library from either side of the King upstairs.

The World Tree route leaves from Southern Lochlann (24, 66), southwest of Murias harbour. Examine the salt-stained stone and enter Stillwater. Follow the fallen leaf. The amber arch returns to the same coast. Old campaign saves retain their progress. The separate Atlas guest trip keeps its original landing.

Back up your save before switching browser origins. Use Node 24 and run `npm ci`, `npm run check` and `npm start`. For loopback play use `node local-play.cjs`. The server logic and world data file are unchanged from r396. Keep credentials and player saves outside this directory.

## Earlier releases

---

# BattleMage / Runestones Online v202 r396 · The South Road

Leave the Moors Guild and turn left at the door for the well (63, 35) and mint bed (66, 35). Follow the road to Moors Port. Find the Glasshouse skiff at the west quay (71, 92), the Kestrel shuttle on the east pad (85, 92) and returned cargo inside the storehouse (96, 89). Visit Glasshouse Nine before boarding the shuttle. The scheduled water run is optional. The carrier packs two flasks at 1 am for a 4 am departure.

The two Starling Court mirrors now look for a safe arrival and a route back. This build keeps the existing climb. Current-layout private Adventure supports the full water route and the new field scenery.

Back up your save before switching browser origins. Use Node 24 and run `npm ci`, `npm run check` and `npm start`. For loopback play use `node local-play.cjs`. Server logic and world data match r395. Keep credentials and player saves outside the bundle.

## Earlier releases

---

# BattleMage / Runestones Online v202 r395 · The Kestrel Bargain

Visit Glasshouse Nine from the water landing in the Moors at (51, 36). Return to Earth and inspect the Kestrel mast two tiles west at (49, 36). A shuttle takes one game hour. Meet Mira or inspect the coil rack. The crew want two sun peppers for a pump repair. Refuse, split the first three loads or send them the first two. Talk to Jory about paying by hand.

Private Adventure on the current Earth layout supports the route. The original salvage and iron trades still work. Back up your save before switching browser origins. Use Node 24 and run `npm ci`, `npm run check` and `npm start`. For loopback play use `node local-play.cjs`. Server logic and world data match r394. Keep credentials and player saves outside the bundle.

## Earlier releases

---

# BattleMage / Runestones Online v202 r394 · The Water Run

In private Adventure on the current Earth layout, look outside the Moors guild. Fill a flask at (49, 39) and find the launch at (51, 36). Sail to Glasshouse Nine. The return trip costs time and never requires silver.

The water in your pack can also cross Stillwater into Reedwake. Its original quest remains in charge of the crossing. The Glasshouse supply order is optional. Spare the guild mint a flask or give exports first claim on the well.

## Local play

Back up your save before changing files or browser origins. Use Node 24. Run `npm ci`, `npm run check` and `npm start`. For loopback play use `node local-play.cjs`. The standalone HTML and packaged index are identical. Server logic and world data match r393. Keep credentials and player saves outside the bundle.

## Earlier releases

---

# BattleMage / Runestones Online v202 r393 · The Toll Road

In private Adventure on the current Earth layout, visit map 2204. Look for the striped gates at (28, 35) and (68, 53). Ask the keeper or follow the ruts north. Both detours work without a conversation.

Decisions apply to future cargo on the two freight lines. A toll moves one silver from the carrier to a local household when the load crosses. A cart already on the long road keeps its route. Old shipments already in transit keep their right of way.

## Local play

Back up your save before changing file or browser origin. Use Node 24. Run `npm ci`, `npm run check` and `npm start`. For loopback play use `node local-play.cjs`. The standalone client and packaged index are identical. Server logic and world data match r392. Keep credentials and player saves outside the bundle.

## Earlier releases

---

# BattleMage / Runestones Online v202 r392 · The Last Cart

## Follow the cart ruts

In private Adventure on the current Earth layout, visit the hollow at (71, 80) in Ériu, map 100. Take the west track to West Tower. Inspect the loaded cart, try mining and follow the iron chips to the claim stone. Copy the pattern for steel boots. Three iron and a good run at the field forge are enough to make a pair.

Local crews take iron from the same finite seams. Ruined smithies have beams to salvage. Who gets the last cart depends on the local agreement. Read the cart tag to find the right smith.

## Scope

64 mines and 20 ruined smithies supply nine established blacksmiths. Older layouts, shared rooms, authored veins and other planets keep their existing rules. Back up Adventure saves before changing file or browser origin.

## Local play

Use Node 24. Run `npm ci`, `npm run check` and `npm start`. For loopback play use `node local-play.cjs`. The standalone client and packaged index are identical. Server logic and world data match r391. Keep credentials and player saves outside the bundle.

## Earlier releases

---

# BattleMage / Runestones Online v202 r391 · Where the Tracks Lead

## A walk in Ériu

On the current Earth layout in a private Adventure, find the hollow at (71, 80) on map 100. Follow the boot prints south or the animal tracks to the den. Leave meat at the den and give it six steps of space. A hungry predator can come for the bait. If Danger appears, deal with the threat before inspecting the trail.

Check the mark on Ebbtide. If another traveler beats you to the pack, read the note and try trading at the hollow. The smith who made the blade works at Silver Estuary Market. Following this lead is optional.

## Scope

208 animal runs on 190 Earth maps. A visit starts the local trail record. Away from the player, dawn can consume a real patch. Detailed movement and combat stay local. Older layouts, fixed story scenes, other planets and shared rooms retain their previous rules.

## Local play

Use Node 24. Run `npm ci`, `npm run check` and `npm start`. For loopback play use `node local-play.cjs`. The standalone client and packaged index are identical. Server logic and world data match r390. Keep credentials outside the bundle. Back up Adventure saves before changing your file or browser origin.

## Earlier releases

---

# BattleMage / Runestones Online v202 r390 · Who Pays for the Watch?

## Try the quay

In a private Adventure on the current Earth layout, visit the quay on map 2203 at (86, 34). Start a kitchen shift, sort provisions at the rack and serve at the counter. Ask for directions, gather Driftwood caps and deliver them. Use **Public works** at the counter, then **Stand for election**.

You can back one project at a time. If you already used the shift, queue the work for dawn. The watch needs a daily wage and a ration. Inspect the post to see the accounts. When you step down, a paid post stays in town and any unfilled order ends.

## Scope

Ordinary field workplaces can run a camp meeting, answer to a family, or elect a warden. Spending starts locally after a visit. The remaining towns, story sites, older layouts and shared rooms keep their existing arrangements. This release adds no remote government panel.

## Local play

Use Node 24. Run `npm ci`, `npm run check` and `npm start`. For loopback play use `node local-play.cjs`. The standalone client and packaged index are identical. Server logic and world data match r389. Keep user data and credentials outside the bundle. Back up Adventure saves before changing your file or browser origin.

## Earlier releases

---

# BattleMage / Runestones Online v202 r389 · A Place of Their Own

## Try the crossing

In a private Adventure with the current Earth settlements, visit Cape York on map 395. Look for Shael Pearl near (7, 50). Ask **Heading out?**. You can put up 4 silver for tools and food before she leaves. You can also let her try on her own.

Check the old counter after several nights. **Open shift** appears if the job and supplies are still available during work hours. Ask **Which way?**, cross west at (0, 44) and look near (94, 44) in Arnhem Land. A bedroll can turn into a tent or torn canvas. Try the fire while it is lit. A settled household sells bread when it can spare a loaf.

## Scope

Twelve new campsite offers and twelve prospective jobs use 48 distinct maps. A household starts making plans when you visit the original workplace. Departures, earnings, support for relatives and transfers follow the game clock. The move itself happens between days. The shared game keeps its existing rules.

## Local play

Use Node 24. Run `npm ci`, `npm run check` and `npm start`. For loopback play, use `node local-play.cjs`. The standalone HTML and the packaged client are identical. The server logic and world data match r388. Keep secrets and user data outside the package. Back up Adventure saves before changing your file or browser origin.

## Earlier releases

---

# BattleMage / Runestones Online v202 r388 · The Return Visit

## First trip

Start a private Adventure with the current settlements. Work beside Shop changes with the food, tools and stock on hand. A kitchen can pay 2 silver. A camp can pay in bread and coin or let you keep the local dish. Sharpening tools helps the crew work. Packing freight puts an extra load on sale. A household with a pantry order pays for produce and includes a meal.

At the Western River Exchange, ask the smith for Guild blades. Look at the marked sword before selling a pelt. A smith short of supplies can make a grip from one ordinary Fur and knock 3 silver off the price. Different shops have different stock and another traveler can buy the blade.

## Return trip

The workplace remembers completed work. A returning cook can serve in one step. A practiced packer or sharpener can collect at the fixture while the shift is open. Start before 5 pm. Reserved jobs last until midnight. The work available today depends on local needs.

At a generated planet's chartered market, check the table for a crop order. Take local pay or choose material and any change. A purchase uses the existing local account. The order reopens on a new day.

## Run locally

Use Node 24, npm ci, npm run check and npm start. For loopback play use node local-play.cjs. This complete package includes the same client as the standalone build. Keep your existing secrets and data outside the archive. Back up saves before changing files or origins.

These changes apply to private Adventure. Existing shared rooms retain host authority. The server code and world data match r387.

## Earlier releases

---

# BattleMage / Runestones Online v202 r387 · What Travels Down the Road

## Take the road

In a private Adventure, check the quay on 2203 or the carters’ rack on 2204 during the morning. Merrin alternates ends each day. Face the carrier with the tied parcel and choose Greet. Take an escort job or buy freight yourself. The carrier leaves at noon if a load and buyer are available.

The main route crosses at (99,34) on 2203 and (0,34) on 2204. After an escort, collect your fee at the far rack. Tova can bring a separate buoy bell from 2205 if the first load is delayed. A sealed parcel on the ground can be recovered. Delivery pays the fee. A second arrival must wait for the next open order.

## Run locally

Use Node 24, npm ci, npm run check and npm start. For loopback play use node local-play.cjs. The seven-file bundle includes world data, host, launcher, package metadata and the same client as the standalone release. Preserve your existing data and environment. Back up your save before changing files or origins.

The new freight circuit belongs to private Adventure saves with the current settlement layout. Existing shared rooms keep their own authority. The next milestone is r388, The Return Visit.

## Earlier releases

---

# BattleMage / Runestones Online v202 r386 · Who Can Afford to Wait?

Run a private Adventure. On map 2203 approach the quay table at (86,34) before nightfall. Take the kitchen shift, sort provisions at the crate at (83,33) and return to serve. The cook sets aside 2 silver for you until midnight. Take freight east for another payday. In Western River Exchange check the smith’s blade rack near (8,5).

A passerby might ask for work or a meal. You can ask about it, help, decline or keep walking. A missed delivery can change the price of supper, the jobs people get and whether a smith will take holds. Delivering goods can reopen orders.

## Local setup

This folder includes the complete game data and the existing server. The standalone HTML matches index.html. With Node 24 run npm ci, npm run check and npm start. For local play use node local-play.cjs. Preserve your current world data, credentials and backups. Keep the same origin or transfer your save when changing hosts.

New economic records live in the private Adventure save. Existing multiplayer authority and protocol stay in place. Test changes on a copy before moving a long-running save. The next planned release is r387, What Travels Down the Road.

## Earlier releases

---

# BattleMage / Runestones Online v202 r385a · Show, Don’t Tell

The standalone client and index.html here are identical. This bundle includes the r385 host, launcher, package metadata and world data. Run npm ci, then npm run check and npm start. For loopback play use node local-play.cjs. Use Node 24 as tested. Keep existing world data and environment settings when updating. Back up your save before switching files or origins.

## Try the build

Start a private Adventure. During daylight approach the south side of the Eastern Iberia camp. Pause a few paces from the boatwright. Answer with Talk or simply pass by. Try Ask around at the salt pans, or speak to the outrider from the road. At night, try turning the bowl and watch the light.

The social, work and alarm changes use the local simulation. Shared rooms retain their existing authority and protocol. A guard can interrupt a chase. Injured civilians recover. An ignored greeting opens no menu. New introduction and work flags fit in the existing personal save records. Original quest flags, rewards and trade ledgers remain in charge.

Ambient travel narration in chat defaults off. Enable it under Narration in chat. Reading to the end of a single job opens its offer. A fresh Accept is still required.

The next scheduled milestone is r386, Who Can Afford to Wait?

## Earlier releases

---

# BattleMage / Runestones Online v202 r385 · People You Can Get to Know

Run with Node 20 or later. Extract all seven files together. Run `npm ci`
then `node local-play.cjs` and open the printed play-r385 file. Ctrl+C
stops the host. The launcher checks the client digest and keeps local data
under local-play-data. Back up your existing character before testing.

In private Adventure try Ask around at a working forge. Ask who can help,
get permission to use a name, then find that person within seven days.
Try asking about work or prices in Chat while offline. Shop and Leave
remain available. The character's private record follows that character.
Older characters retain the geography in their save. An r384 character
can continue. A fresh Adventure gives you the newer Earth fields.

The local answers are written game rules. Suncat and open-ended connected
requests still require a working server. The server code, dependencies
and world data in this archive are unchanged from r384.

## Earlier releases

---

# BattleMage / Runestones Online v202 r384 · A Place Before a Quest

Use Node 20 or later. Extract all seven files into a fresh directory.
Run `npm ci` and `node local-play.cjs`. Open the printed play-r384 file
in a separate profile. Ctrl+C stops the local host. The launcher keeps test
data in local-play-data and checks the packaged client hash.

New characters receive the revised Earth field layout and market streets.
Older characters keep their existing places, activities and deliveries.
Back up any existing save. Use a separate profile to try the new layout.
In private Adventure, travel to 2205. At its normal spawn go two tiles
south, seven west, then face west. Inspect the market board or take the
road. In Western River Exchange go fourteen south, six east and ten north
to reach the smith. Terrain changes and occupied lanes may affect movement.

The offline client owns the private character's work and delivery records.
Server logic, authority, dependency set and world data are unchanged.

## Earlier releases

---

# BattleMage / Runestones Online v202 r383 · The Road Through Rain

Use Node 20 or newer. Extract all seven files into a fresh directory.
Run `npm ci` and `node local-play.cjs`. Open the printed play-r383 file
in a separate browser profile. Stop the local host with Ctrl+C. The launcher
keeps its test data in local-play-data and checks the release client hash.

The standalone HTML runs private Adventure without local server setup.
For a repeatable check in a test save, head east on map 2203 from tile
(97,25), turn at (11,25) on 2204 and walk back to (96,25). Try a held
movement input. Use `.hack//stride` after the crossing for timing and
`.hack//perf` for the live display. The air changes over five tiles while
local weather rules follow your actual position.

The client shares terrain and town geometry with the neighboring strip
and prepares the likely next field in small steps. Save format, shared
authority, server logic and world data are unchanged. Preserve your previous
build and save. Android hardware measurements are still needed.

## Earlier releases

---

# BattleMage / Runestones Online v202 r382 · After the Flood

Open index.html for private Adventure. At Liangzhu’s supper table (33, 54), choose Town book → Office → Flood works. Three river reed fibers fund a public gift, flood mats and a shelter. Inspect the two sites after three clear nights. A completed town bank opens six days early.

A paid watch patrol can leave Orr exposed. Killing him is permanent and takes explicit confirmation. The Reedbank family inherits its home, the clerk keeps the accounts and the benches elect the next warden. If the cutters take over the bank, you can leave them independent or petition the new government to reunite the works. Visit Watch to resolve any warrant.

At Baodun, two fishers can return to abandoned hearthstones. After they walk home, bring raw meat and river reed fiber to Min (37, 51) or the Dike Cutter (39, 55). Choose Rebuild the hearth and follow Camp trail. A working rack can support the village cutters or remain a source of barter.

## Local server

Back up your existing data. Extract all seven files together in a clean directory, with Node 20 or newer. Save storage can differ between file paths and browsers.

```sh
npm ci
node local-play.cjs
```

Open the play-r382 file printed by the launcher. The server program and bundled world data are unchanged from r381.

## Earlier releases

---

# BattleMage / Runestones Online v202 r381 · The Three Seals

Open index.html for offline play. In private Adventure, go to a supper table and select Town book → Office → Diplomacy. Try Liangzhu (33, 54), Hongshan (45, 98) or Baodun (38, 41). Choose Call a hearing to bring Hongshan’s road lamp levy before the villages. Anyone can petition. Only a sitting warden may sign as the player or spend the public store. The next sitting takes place at night.

The lamp levy is a one-time claim on a public bundle. A paid or equal pact shares named warrants. Baodun votes independently. At Watch, guards arrest once per warrant and release on summons. A timely surrender costs no ward. Ordinary death, respawn and quest progression are unchanged. Arrest, trade sanctions and diplomacy are limited to this private Adventure trial.

## Local server

Back up your existing data. Extract all seven files together in a clean directory, with Node 20 or newer. Save storage can differ between file paths and browsers.

```sh
npm ci
node local-play.cjs
```

Open the play-r381 file printed by the launcher. The server program and bundled world data are unchanged from r380b.

## Earlier releases

---

# BattleMage / Runestones Online v202 r380b · A Clearer View

Open index.html to play offline. Choose Battle, then Tactics. Select Eagle Pass for its stepped ridges or Mill Hollow for its cottages. Press 2D to see the illustrated overhead board. The numbers label stretches of raised ground. Tap an empty tile in the normal command view to inspect it. Pinch to zoom in for a closer look. Press 3D to return at any time during play.

Buffs appear as fine colored arcs at the sides of a unit. The number on the little shield counts remaining ward hits. Turn order, Triumph and Defeat portraits use the Sprite textures setting. Facing arrows sit at the feet in 2D.

## Local server

Back up your save and existing data. Extract the complete package to a clean folder with Node 20 or newer. Browser profiles, origins and file paths can have separate saves.

```sh
npm ci
node local-play.cjs
```

Open the play-r380b file printed by the launcher. The server program and its bundled world data are unchanged from r380a.

## Earlier releases

---

# BattleMage / Runestones Online v202 r380a · The High Roads

Open index.html to play offline. To try the new Tactics maps, choose Battle, Tactics, then Mill Hollow or Fallen Court. Select a 16×16 board and seed 83 to explore the test terrain. The normal opening positions are at the deployment areas. Screen captures in the test kit include parties placed near the centre to demonstrate combat at close range.

Tactics now uses textured figures, smaller bases, continuous multi-square cottages and stepped terrain. The Sprite textures preference controls unit materials. A breached cottage loses its roof. Its remaining sections keep their individual collision and can still be attacked. Use the height readout, movement costs, terrain cover and attack previews to choose between routes. Existing saved recipes generate the new layouts.

## Local server

Back up your save and existing data. Extract the complete package to a clean folder with Node 20 or newer. Browser profiles, origins and file paths can have separate saves.

```sh
npm ci
node local-play.cjs
```

Open the play-r380a file printed by the launcher. The server program and its bundled world data are unchanged from r380.

## Earlier releases

---

# BattleMage / Runestones Online v202 r380 · The Reed Watch

Back up your Adventure save and server data. Open index.html for standalone play. File, browser profile and origin changes can separate saves. For local hosting, extract into a clean directory with Node 20 or newer.

```sh
npm ci
node local-play.cjs
```

Open the play-r380 file printed by the launcher. The server program and its original world data are unchanged. The watch and incident records belong to private Adventure.

## Try a patrol

Near the Hongshan supper table at (45, 98), open Player → Town book → Watch. Request protection and supply one shift with two silver and a meal. The village needs a spare reed bundle for the pennant. The officer travels from (33, 94) to the bank at (45, 87). Look in Watch for the position, payment and outcome. An officer on the road leaves the post uncovered. At Liangzhu a player warden can sign Budget → Military → Mark a watch post.

Talking to Sable, Dara or Una can reveal an explicit Strike option. Only a confirmed blow injures a resident. Close witnesses can identify the attacker. Check Watch for the local case and return to a staffed table to answer a warrant.

## Earlier releases

---

# BattleMage / Runestones Online v202 r379c · The Night Shift

Back up your Adventure save and server data. Use index.html for standalone play. File, profile and origin changes can separate saves. For local hosting, extract into a clean directory with Node 20 or newer.

```sh
npm ci
node local-play.cjs
```

Open the play-r379c file printed by the launcher. This release updates the client, launcher and package metadata. Network authority and world data remain unchanged.

## At the supper table

In a private Adventure, visit a Reed Road supper table and open Town book → Work reports. A signed instruction reserves bundles. Each night a crew can deliver one bundle per town if its worker, clerk and route are available. Work stays visible and inspectable at its site for twelve local nights after the latest delivery. The report keeps the worker, cost, coordinates and lot number.

At Liangzhu (33, 54), an elected warden can sign a Budget. Try Culture → Copy reedcraft lessons. Inspect Demet’s folio at (40, 42) after the shift. When the route is blocked, open the petition to review the alternate lesson and confirm the change, or clear the path. Hongshan and Baodun have their own NPC leadership. Shared play has no budget authority.

## Earlier releases

---

# BattleMage / Runestones Online v202 r379b.1 · Ruby and Iron

Back up Adventure and server data first. Open index.html for offline play. A different filename, browser profile or origin may use separate save storage. For local hosting, extract into a fresh directory with Node 20 or newer.

```sh
npm ci
node local-play.cjs
```

Open the play-r379b.1 file named by the launcher. This release updates the client, local launcher and package metadata. The network server and world data are unchanged.

## The Four Kings

The Witch Queen’s Red Pyramid has faceted ruby walls and the Fairy Queen’s court has embossed gold. Before you receive the Emperor’s commission, the Djinn will throw you outside. Once commissioned, you can confront him normally. Returning heroes keep their existing quest progress.

## Combat feedback

Choose Off, Damage dealt only or All combat feedback. All puts your incoming losses and defense icons beside YOU in first person. In other views they follow your character. Previously enabled displays start on All. First-time players start on Off.

This is a visual and gameplay maintenance release. The r379b budget controls remain available. Execution of new spending directives is still planned for r379c.

## Earlier releases

---

# BattleMage / Runestones Online v202 r379b · The Ruler’s Seal

Back up your Adventure and server data first. Open index.html offline for personal play. A different browser profile, origin or HTML filename may use separate save storage. To host locally, extract into a fresh directory with Node 20 or newer.

```sh
npm ci
node local-play.cjs
```

Open the play-r379b file named by the launcher in a separate profile. The network server and world data are unchanged. Use the previous build's backup to go back.

## The Reedbank warden

In personal Adventure, complete The Reed Road compact and return to Liangzhu (171). Near the supper table at (33, 54), open Player → Town book → Office and stand for election. The cutters and glaziers can elect you if the public store has a spare bundle. Only the sitting warden can open Budget. Sign at the table. A character carrying river reed fiber may also donate a bundle in Office. A donation gives no title.

Choose among Culture, Resources, Trade, Military and Public works. Tap a priority to select a brief, then use the plus button to assign a whole bundle. Tap Review orders to see the responsible office, area and spending ceiling. Sign with Confirm. A revised plan replaces the previous one. To recall every directive, remove all its bundles and confirm the empty plan.

The clerk marks specific bundles in Stores. Existing duties can reduce the order or cancel it, depending on your shortage setting. The review date releases unused goods. Public grants and other earlier obligations continue. Task execution for the new directives is planned for r379c. Ordering a task grants no immediate benefit. This is a local Adventure feature. Shared rooms retain their existing rules.

## Earlier releases

---

# BattleMage / Runestones Online v202 r379a · The Public Ledger

Back up your Adventure and server data first. Open index.html offline for personal play. A different browser profile, origin or HTML filename may use separate save storage. To host locally, extract into a fresh directory with Node 20 or newer.

```sh
npm ci
node local-play.cjs
```

Open the play-r379a file named by the launcher in a separate profile. The network server and world data are unchanged. Retain your r378 save if you want to go back.

## Follow a bundle

In personal Adventure, visit Hongshan (165), Baodun (170) or Liangzhu (171) and open Player → Town book → Stores. Balance distinguishes the protected reserve from promised or free bundles. Receipts lets you tap a bundle tag to follow its movements. Obligations shows the next payment and any arrears. The book is public to visitors. No policy controls are included in this release.

In Baodun, bring river reed fiber to the supper table (38, 41). Use Landing to donate one bundle. Check the table after a night. If you take the unsealed relief bundle, the town owes the net makers a replacement at the original handoff. The clerk keeps the last bundle in reserve. A late payment waits for a spare, even while the collector is on the road.

Opening an older book leaves it untouched. The next civic update carries existing balances into the new accounts. Earlier stock may have a Prior tag where its exact source is unknown. Older completed transactions create no new claims.

## Earlier releases

---

# BattleMage / Runestones Online v202 r378 · The Common Landing

Back up your Adventure and server data first. Open index.html offline for personal play. A different browser profile, origin or HTML filename may use separate save storage. To host locally, extract into a fresh directory with Node 20 or newer.

```sh
npm ci
node local-play.cjs
```

Open the play-r378 file named by the launcher in a separate profile. The network server and world data are unchanged.

## A petition at Baodun

In personal Adventure, go to the supper table in Baodun (170) at (38, 41). Open Town book → Landing. To get moving early, bring a bundle of river reed fiber for the public store. The benches can fund a survey only if they can leave one bundle at home. Ren and Lian work beside the table. Talk to Lian before proposing High Reach.

Follow the workers to the river or leave them to it. If there is a fishing household on this bank, visit the hearth when the survey stakes go up. The first negotiations can change the outcome. Check Stores and Minutes for the costs, then inspect the landing by the water. This is one public project per personal save. A refused petition can be revised.

Save a copy of your r377 Adventure if you want to return to the earlier release.

## Earlier releases

---

# BattleMage / Runestones Online v202 r377 · A Hearth of Their Own

Back up Adventure saves and any existing server data first. Open the HTML to play offline. A new filename, browser profile or origin may have its own save storage. To host locally, extract into a fresh folder and run these commands with Node 20 or newer.

```sh
npm ci
node local-play.cjs
```

Open the play-r377 file printed by the launcher in a separate profile. Server logic and shared world data are unchanged.

## Find the household

In personal Adventure go to Baodun (170). Open Player → Camp trail. Approach the crossing at (39, 55) or talk to the Salt Clerk, Dike Cutter or Min Boatwoman to start their decision. The two workers look for a place to fish. They can set out without you. The map and journal show who left, what they took, where they went and what the crossing lost.

Bring a bundle of river reed fiber or one raw meat if you want to help. The clerk can offer work at home before departure. Follow the pair to see whether they manage to feed themselves. A successful household can trade smoked fish after six nights. Ask the clerk how the crew is doing.

This story runs once per save. The camp is a household. It has no town office or private title. Shared rooms do not run the household simulation. Keep the earlier save with the earlier build if you want to replay the decision.

## Earlier releases

---

# BattleMage / Runestones Online v202 r376 · Two Rivers

Back up your Adventure and server data. To play offline, open the included HTML. A new filename or browser profile may have separate save storage. To start a local server use Node 20 or newer in a fresh extraction.

```sh
npm ci
node local-play.cjs
```

Open the play-r376 file printed by the launcher in a separate profile. This is a personal Adventure update. The network server and shared world data are unchanged.

## Two Rivers

In Kemet (43) or Liangzhu (171), open Player → River work to see the route and your position. Walk up to a marked site, face it and use Talk or Inspect while on foot. A nearby visit starts the job. Both crews work while you travel. There is no quest to accept.

### Kemet

The Nekhen store stands at (41, 80), east of the vats. Henu needs two sealed jars moved over a break in the channel. Bring a bundle of river reed fiber or meet Dedi at (44, 54) before the crossing. The clinic gets first claim. A kitchen can use raw meat before departure or after a short delivery.

### Liangzhu

Look beside the old sluice at (15, 30). Compare the lower mark at (20, 49). Take a rubbing to Fen or the market clerk at (31, 53) before the hearing ends. A bundle of river reed fiber can patch a split directly. Tell Fen or the clerk if the tally needs updating. The elected warden can decide whether to release a public bundle at the hearing. The Town book records the result after Fen returns.

Each visit uses the original geography and existing services. Both events are fictional and run once per character. No previous save needs a conversion tool. Back up your pre-r376 save if you want to return to the earlier build.

## Earlier releases

---

# BattleMage / Runestones Online v202 r375 · Who Holds the Seal

Back up your Adventure and server data. To play offline, open the included HTML. A new filename or browser profile may have separate save storage. To start a local server use Node 20 or newer in a fresh extraction.

```sh
npm ci
node local-play.cjs
```

Open the play-r375 file printed by the launcher in a separate profile. The server code is unchanged. The three town books are part of personal Adventure.

## Who Holds the Seal

In Hongshan (165), Liangzhu (171) or Baodun (170), open Player → Town book. For local actions, stand at the town table while it is safe. You can also use Gather → Land records → Town book. The three pages show the office, stores and latest minutes.

The community makes its own decisions each night, wherever you adventure. Watch Sela retire, or follow a vote from the ballot to the ruling. At the Liangzhu table (33, 54), filing The Reed Road lets you seek the wardenship. Standing is optional. Check the election date and relief pledge before entering. A failed pledge can cost you the seal. The household inheritance, your purse and each village store are separate.

## Earlier releases

---

# BattleMage / Runestones Online v202 r374 · The Reed Road

Back up your Adventure and server data. To play offline, open the included HTML. A new filename or browser profile may have separate save storage. To start a local server use Node 20 or newer in a fresh extraction.

```sh
npm ci
node local-play.cjs
```

Open the play-r374 file printed by the launcher in a separate profile. The host logic and its flight rules are unchanged. Use personal Adventure for the new land records and Earth Shield.

## Tactics

Projectile and area attacks show ATK and the outcome above each affected unit. A red cross marks the defeated sword or shield. A ward can stop a winning attack. The battle log keeps the original caster and defender.

## Earth Shield

Use Spells → Earth Shield and enable it for the hotbar if desired. The block appears one space ahead, level with your feet. An attack must beat a fresh 1d3 to break it. A tie holds. Recast after three seconds to reposition the block. The block lasts for this map visit. The old terrain controls and G shortcut are retired. Existing homes, beds and bound stone are retained.

## The Reed Road

At Hongshan (165), use Gather at the table by (45, 98) and select Land records → The petition. Follow the quest south to Liangzhu and west to Baodun. Use Player → Land to check a plot or locate a reed bank. The two border crossings must be made in person. A short pass or a permanent seasonal cutting right gives access at the northern banks. Baodun allows common use in season.

## Earlier releases

---

# BattleMage / Runestones Online v202 r373 · Under Two Roofs

Back up your Adventure and server data. To play offline, open the included HTML. A new filename or browser profile may have separate save storage. To start a local server use Node 20 or newer in a fresh extraction.

```sh
npm ci
node local-play.cjs
```

Open the play-r373 file printed by the launcher in a separate profile. The host logic is unchanged. Test new movement in offline Adventure first. The host still uses its existing flight rules. The household story is for personal play.

## Under Two Roofs

At Hongshan (165), use **Gather** at the table near (45, 98). Pick **Family book** and **Witness departure**. Finish any work or promise blocking the trip. Sela takes the wick bench while Kiran travels. The household supplies the meals and pay.

After one night visit Baodun (170) near (38, 41). After two nights visit Liangzhu (171) near (33, 54). After the third night use **Witness return** at the Liangzhu table. Rest one more night and meet Kiran at home. **Send word home** cuts the journey short before training ends. Look under **People** to read your last account and open a family branch.

## Traveling across borders

Keep moving over supported ridges. A taller natural face needs a successful climbing roll. A fall retains its height. High-AGI characters keep their remaining jump. Flight continues across safe adjacent regions, including supported natural perches. A low flight, blocked destination or closed route can still stop you. Generated planets and guest worlds use the shared surface traversal. Cold regions can still pause briefly on activation.

Bryn can use the covered lane at Liangzhu. Legacy bind points on retired regions move onto the current atlas. For Meluhha from Anzan, enter Bakhdi near (99, 71) and head south at (76, 99).

## Earlier releases

---

# BattleMage / Runestones Online v202 r371 · After the Bell

Back up your Adventure and host data before upgrading. For local play, open the standalone HTML. For a local server, extract the complete archive in a fresh folder. With Node 20 or newer, run `npm ci` and `node local-play.cjs`. Open the play-r371 file printed by the launcher in a separate browser profile. A new filename or profile may have separate save storage.

## A day in Thaldor

In offline Adventure, visit a generated settlement with two working households. For example, try Thaldor · 6.6 in the Elara League near the table at (47, 43). Stay close during the 08h–17h shift. Let both residents make their deliveries and meet at the table. Face one, tap **Ask → After work** and try **Why now?** and **Supplies**. Use More or About you if needed. Check **Journal → People → Work history** after another shift.

An unpaid shift can mean making supper, practising fine cuts or taking a lantern along the lane. A worker can also enjoy the trade they already have. Deliveries, promised turns and sleep come first. A watch can fail in storms or near a predator. Two setbacks can change a plan. Indoor work can progress while away. Patrols require a local visit. Keep this as a private Adventure. Connected play does not advance these personal shifts.

## Earlier releases

---
# BattleMage / Runestones Online v202 r370 · The Hungry Hills

Back up your Adventure first. Open the standalone HTML for local play. For a local server, extract the complete archive in a new folder. With Node 20 or newer, run `npm ci` and `node local-play.cjs`. Open the play-r370 file printed by the launcher in a separate profile.

## Find the wolves

In Armorica, choose **More → Wolf country** at the watchfire near (7, 13), or speak to **Ena** at (36, 27). Read the tracks, check the recent signs or tend the herd. The western and eastern wolves look for different feeding grounds. Hunting out the nearby runs can put young goats at risk after 18h.

Bring the goats in for free, stand near them or hire Ena for 2 silver. New kids need the herd out on pasture and at least two feeding patches ready. The breeding pair stays safe. The herd belongs to this Adventure. Time advances through ordinary play and rest.

This pilot covers Armorica's field wolves and a separate herd. It leaves other regions, story animals, player hunting rewards and the r369 Sword rules in place.

## Earlier releases

---
# BattleMage / Runestones Online v202 r369 · A Blade of Their Own

Open index.html for standalone play. Back up your adventure first. For local multiplayer, extract the complete archive into a fresh folder. With Node 20 or newer, run `npm ci` and then `node local-play.cjs`. Open the play-r369 file printed by the launcher in a separate browser profile.

## Try a guild blade

Visit a participating regional smith in Adventure, for example Flowering Peninsula Market. Open **Guild blades** for price, ownership and recent transfers, or buy a marked weapon under **Shop → Items**. The same physical sword and dagger appear at both counters. Equip one from Gear. Bring it back to its original smith unequipped if you want to sell it. The guild's **Adventurers → Equipment** entry shows what the local adventurer carries and how much silver they have left.

A Sword card can be collected by any class. Only a Battle-Mage can invoke it as a weapon in the field. A physical sword works without a card. Someone who knows the Sword skill can use that skill separately.

During daytime an idle guild adventurer can walk to the smith after the first game hour, buy a sword and put it to use. After paid work they may trade the sword in for a Boar Tusk Dagger. Buying first leaves the smith without that piece. Moving, selling or recovering your own blade does not create another copy.

The nine regional smiths use your Adventure save, including when you are signed in. A public party does not share a smith's rack. Existing shared encounters, other shops, story equipment and battle modes keep their own rules.

## Earlier releases

---
# BattleMage / Runestones Online v202 r368 · While You Were Away

Open index.html for the standalone game. Back up your adventure before switching builds. For local multiplayer, extract the complete archive into a fresh folder. With Node 20 or newer, run `npm ci` followed by `node local-play.cjs`. Open the play-r368 file printed by the launcher in a separate browser profile. Local server data stays in local-play-data.

## Follow a guild hunt

Visit a regional Earth guild and select **Adventurers**. Once a guild hunter accepts a lair assignment, follow them into the ruin or go somewhere else. You can rest, save, reload, return partway through the fight or stay away. The game's clock advances the hunt. Closing the browser does not advance time.

The adventurer packs two field rations. Their route, wounds, remaining provisions and the specific creature they set out to hunt matter. They can win without your help or retreat empty-handed. Check **Adventurers → Earnings** for the latest report. Only the hunter's finishing blow earns proof. Payment comes after the return and report. You can still help, or take the last blow for ordinary player rewards.

This applies to personal hunts on the nine regional guild routes. In connected Solo play, use **Travellers & parties → Use personal guild ruins** outside a ruin. Shared ruins keep their server encounters separate. New postings belong to players for the first game hour. You may find freight or no suitable quarry on a given visit.

## Earlier releases

The following notes describe older versions. In particular r368 supersedes the r367 rule that required staying in the ruin.

---

# BattleMage / Runestones Online v202 r367 · A Fight You Can Enter

Open index.html for standalone play. Back up an existing adventure before upgrading. To test locally with a server, extract all seven files to a new folder. With Node 20 or newer, run `npm ci`, then `node local-play.cjs`. Open the generated play-r367 file printed by the launcher in a separate browser profile. Test data stays in local-play-data.

## Joining a hunt

Visit a regional Earth guild and choose Adventurers. Check for a lair assignment. You may have to return later, since the guild leaves a new posting open to you for the first game hour. Only eligible replacement creatures in the nine regional guild routes can become quarry. A guild member can also choose a freight job instead.

Follow the adventurer into the ruin. You can watch, walk closer, target the quarry or fight alongside them. If you or your summon wound it, the guild notes your help. For the adventurer to earn the bounty, they must land the killing blow, bring back proof and report. If you finish the fight, the usual player combat rules apply. Look under Adventurers → Earnings for the last result.

If the adventurer loses the last ward or runs out of chances, they fall back. Returning to an unfinished duel resumes the fighters' positions, wards and status. Unloaded ruins cannot award a victory.

## Playing with or without a connection

You can visit local counters, make a deposit, trade, take a survey, rest and ride a carriage with a fresh Adventure. Signing in no longer closes these services. Live chat, online writing requests and party options are dimmed while disconnected. Reconnect stays available. Private hunts run in your own campaign while offline or connected solo. In Solo mode the nine guild ruins use your campaign by default. To use their server creatures instead, open Travellers & parties outside the ruin and choose **Use shared guild ruins**. Switch back with **Use personal guild ruins**. Party, LFG and PvP play keep the shared encounters.

## Previous releases

Use the r367 launcher and game together. Instructions below describe earlier releases.

---

# BattleMage / Runestones Online v202 r366 · A Day at the Workshop

Open index.html to play offline. Back up your current save before trying this build. For local play, extract all seven files together in a fresh folder. With Node 20 or newer, run `npm ci`, then `node local-play.cjs`. Open the play-r366 file printed by the launcher in its own browser profile. Test data lives in local-play-data. Use the matching r366 host for landing retries.

## At the workshop

Visit a working settlement on a generated planet during the day. Watch both workers bring their goods to the table. If you leave after one delivery, that worker keeps the day's pay. Return before midnight and the table remembers the delivery. Sleep through the night and check the work history. An interrupted shift closes with the work each person actually did. A later full day away can be counted normally. Connected days keep the physical table available but do not earn offline catch-up pay.

## Try Lost Coast

From a saved Adventure on safe ground, type `.hack//edit` in chat. In Mapmaker's Create section choose **Private planet**. Keep Lost Coast, lost-coast and Ocean, then tap **Generate planet** and **Stay here**. Open `.hack//atlas` and select **Galaxy**. Pick Lost Coast under **Private planets**, then **Travel now**. Use **Rename region** there to leave your own name on the map. Return to Earth before traveling to another planet.

Your adventure stores up to six private planets and the most recent 16 trips locally. The same seed and climate reopen the same planet. Travel solo. When connected, sign in as the creator to edit a private chart. This feature leaves ordinary Mapmaker project exports in their own library. It does not publish your planet or synchronize private changes to other players.

## Earlier releases

The following notes refer to earlier versions. Use the client and launcher included with r366.

---

# BattleMage / Runestones Online v202 r365 · One Confirmed Hunt, One Meal

Open index.html to play offline. Keep a backup of any save you want to retain. For local multiplayer testing, extract all seven files together in a fresh folder. With Node 20 or newer, run `npm ci`, then `node local-play.cjs`. Open the generated play-r365 file named by the launcher in a separate browser profile. The launcher uses local-play-data for test state.

## Wildlife in Adventure

Field wolves now feed and grow after killing their chosen prey. Roaming hunters still choose prey by hunger and diet. Field hunters still follow the rules of their own feeding grounds. Watch from a distance so the wildlife has room to hunt. A rabbit can defend itself or escape, and a player who finishes the fight leaves the wolf without a meal.

An eligible catch reduces hunger by up to 45 and adds up to six wildlife XP under the existing cap. Only the animal that landed the killing blow gets credit. Returning to the region and loading a save preserve the result. Older signs on the ground cannot award a meal.

This change covers active offline encounters. Shared hunting, remote simulation, combat odds, quest content, creature data and server logic are unchanged. The verification tools and the release handoff are separate downloads.

## Earlier releases

Instructions below apply to their labeled versions. Use the r365 launcher and client together.

---

# BattleMage / Runestones Online v202 r364 · Guild Adventurer Navigation

Open index.html to play offline. For local play, extract all seven files together into a new folder and use Node 20 or newer. Run `npm ci` and then `node local-play.cjs`. Open the generated play-r364 file printed by the launcher in a separate browser profile. Keep your old save backed up. Test accounts and local server changes live in local-play-data.

## What changed

An adventurer following a guild assignment now checks the walk between tiles, including door frames, floor height, headroom, nearby people and the player. A new obstacle can send the adventurer around another way or make them wait. Routes are planned in small batches and reused while valid. If you reload in mid-stride, the adventurer resumes at the last tile center reached, once it is clear.

## What to watch for

In an offline Earth adventure, watch a guild member who has taken a lair job enter a loaded cave. At Warm Sea Market, Merith can now turn south beside the entrance frame. Give her and her quarry space. Taking the last blow yourself can send her home without proof. She still has to earn a victory under the existing combat rules.

This pass covers local movement during existing guild jobs. The game still advances distant travel by stages, and a hunt cannot score an unattended hit. The server logic, rewards, lighting and combat rules carry forward. The changes apply to the nine existing Earth guilds with independent adventurers. No new quests or dialogue were added.

## Previous releases

# BattleMage / Runestones Online v202 r362 · What We Owe

Open index.html for offline Adventure. For a local game, extract all seven files into a fresh directory. With Node 20 or newer, run `npm ci` followed by `node local-play.cjs`. Open the play-r362 file printed by the launcher in a separate browser profile. It keeps accounts and world changes in local-play-data. Keep a copy of your save before testing.

## Start with a conversation

Find a working field settlement. Use **Word around town** at the common table, follow its lead and speak with the resident. Try **Ask** if another quest takes priority. At Earth markets, meet two different workers. Advance the final dialogue page with **Next**. There are two decisions on an offer, Accept and Decline. A refusal keeps the offer open while the situation lasts.

## Return after a night

* If two workers wanted the same shipment, speak with the one who lost. Read the tally and hear the winner in either order. You can investigate first. Accept before making an agreement at the table. Try sharing the turns on one save and giving the next three to one side on another.
* After teaching a skill, ask the teacher about an unsigned page. Pick up the pupil’s draft. Keep it private or publish it on the teacher’s terms. Check People for shared lessons.
* After covering a market shift, arrange a day off with the other worker. Return after another midnight to check the handover. Only the chosen worker gets the extra rest benefit.
* When a meal and a cleared route or watch involve different tables on the same map within three days, check back with the cook. Seal an available serving and take it to the other table. A sold-out stall cannot fill the order.

A pair remembers how each person regards the player and the other worker. Those opinions influence future cooperation, the requests they consider and how long they will wait. The same pair skips a repeat of its last follow-up type. Unfinished business can close without the player. Earned hand-ins wait. A local resolution grants no player reward. New player completions use the shared receipt and completion window for 10 XP and one listed item. Ordinary guild commissions keep their own workflow.

The People notebook summarizes known local outcomes. Accepted follow-ups are in the journal and appear under **Promises and disputes** in `.hack//quests`. Storage is bounded to 72 local records, 144 relationships and 64 archived journal rows, with active agreements protected. Older inactive memories may be retired.

## Moonwell Prime

In the main offline adventure, follow **The Empty Seat** through Stillwater. The six named towns have their own quest scripts. Look beyond their gates for a working field settlement. Orra workers count an empty place, White Antler workers use witnesses and the Hollow Choir returns the last call first. The actions are dialogue choices. Text alone is enough. A wrong answer can be retried. Going straight to a marked predator still works. Older routes already in progress keep their original report step.

## Scope

This release uses existing residents, points on the map, inventory, market supply and the in-game clock. It does not replace the six specialist town stories, the trail hunts or the guild board. Other generated planets use the common system. Live multiplayer, custom server instances, arena, creator previews and separate planet exports do not run this offline feature. The r361 server code is unchanged. This package includes the matching r362 client and launcher.

Verification uses scripted headless interactions and local connections. Graphics, audio, physical Android performance and extended multiplayer sessions still need device playtesting.

## Previous releases

# BattleMage / Runestones Online v202 r361 · A Life of Their Own

Open index.html for standalone play. For a local server, extract all seven files into a fresh directory. With Node 20 or newer, run `npm ci` followed by `node local-play.cjs`. Use the play-r361 file named by the launcher in a separate browser profile. Local accounts and world changes go in local-play-data. Back up your existing saves before playtesting.

## How to find a request

Play an offline Adventure. Visit a working settlement such as Eastern Iberia, Aquitania, Qedar or Moors Coast. Find the common table and choose **Word around town**. Follow the name and coordinates to the resident. Their first topic may be a clue such as **Two tally marks?** or **Those tracks?**. If that person is busy with an older quest, face them and use **Ask**. Some options are under **More**.

In an Earth market such as Warm Sea Market, use **Ask** with at least two local workers. Check with both of them. Residents already known to the town simulation may also take part. A character who has yet to meet a suitable second person may have no request.

The player must choose the topic and advance the final dialogue page with **Next**. Inspect the reward or choose **Accept** or **Decline**. A refusal leaves the matter open while the locals are still working on it. Open the journal to follow an accepted job. The people notebook shows local matters you have heard about. The creator command `.hack//quests` lists **Local circumstances** as a journal source.

## Six kinds of help

| What you find | Ways to intervene | What can change |
| --- | --- | --- |
| Empty stall or late meal | Gather a local ingredient or give one from your pack. | A portion leaves your pack. The table offers another meal each day. |
| Uncertain route | Visit both landmarks in either order. Check the coordinates in the journal. Report back. | Carriers can send another load each day. |
| A predator near the village | Defeat the indicated animal, or survey the two points and report a detour. | The road can stay open with the animal alive. |
| Competing claims | Hear both workers in either order. Return to the common table and choose whose mark stays. | Your decision favors either freight or kitchen supplies. |
| A shared skill | Learn a real resident’s craft from them. Try again if needed. Pass the advice to the learner. | Village meals become cheaper, or a market worker gains preparation for a future task. |
| Shift coverage | Speak to the second worker. Arrange morning or evening duty and check back with the first worker during the chosen hours. | A market worker can recover up to two energy on a future decision. |

A successful hand-in awards 10 XP and the item shown in the offer. A local specialty or Workday bread goes to the actual inventory. Quest updates replace earlier pending updates for the same job. Use the completed entry to inspect a recent receipt. Ordinary commissions retain their existing board and guild reputation.

## What happens when you leave

The first visit brings an eligible place into the local simulation. Each place keeps one current situation. The choice considers residents, skills, caution, interests, work, weather, real table supplies, nearby wildlife and recent requests. A depleted stall and an unfilled freight order can produce different approaches in the same settlement. Recent experiences influence later choices. A successful hand-in earns extra time on a future request there.

The offer states how many in-game nights remain. Time advances through the existing world clock, including rests that cross midnight. Closing the app does not pass time. Some workers interrupt their ordinary walk to seek help at the table. A carried load, an existing order and supper take priority. Away from the player, the town can decide the matter when the deadline arrives. An accepted job then closes as **Resolved locally** without paying the player. If only a final report, lesson handoff or table decision remains, the participants wait for the player.

Village trade changes last three market days including the day of resolution. A different situation can develop after a few quiet days. For performance, local records are bounded to 72 places, with up to 64 older accepted results in a separate history. Active commitments are protected.

## Scope and verification

This first pass covers eligible offline field settlements on Earth and generated planets, plus participating Earth market workers. NPCs use existing dialogue, paths, trade, time, inventory and quest services. There are six situation types. The system does not write unrestricted stories or simulate a new request for every NPC. Existing authored stories, the retired unaccepted Bell in the Fog request and ordinary guild commissions stay separate. The new situations are disabled during connected multiplayer, arena, creator previews and custom server instances. The complete server package retains the r360 server implementation with the matching r361 client and launcher.

Headless checks use simulated video, audio, clock and player actions. They cover offers, different resolutions, a settlement deciding a matter during travel, saving, reward inspection and older campaign and guild behavior. Server checks cover startup and two local socket connections. Physical Galaxy S9 and Pixel 9 gameplay and a shared multiplayer campaign remain unverified.

---

## Previous releases

# BattleMage / Runestones Online v202 r360 · The Hidden Ledger

Open index.html for standalone play. To try local multiplayer, extract all seven files into a fresh directory. With Node 20 or newer, run `npm ci`, then `node local-play.cjs`. Open the play-r360 file named by the launcher in a separate browser profile. The launcher keeps local accounts and world changes in local-play-data. Back up existing saves before playtesting.

## Quest registry and hidden encounters

The journal reads 36 named sources, then reconciles campaign progress, the Treasure Snake and journey history. Each entry has a source and a rule for handling rewards. A scripted story can pay its own rewards without also earning a generic completion. Ordinary guild commissions keep the board, rank and reputation rules. If another adventurer settles a problem independently, the player's journal can close the lead without granting the player a reward.

The journal can show reward details for the last 32 quest receipts earned in this build. Opening the details never claims a reward. Removing old display data leaves the separate payment record in place. Earlier saves retain their existing progress. The game does not reconstruct missing reward details for earlier payouts.

## Creator checks

While exploring safely, enter `.hack//quests` in chat. The command stays local. Close and reopen the audit to refresh the snapshot.

- Journal shows the source, status and payment rule for each visible entry. Paid indicates an individual quest reward recorded by the quest system. Commissions use the guild ledger.
- Recent lists up to 64 events in the current session. Look for the offer, the decision and the payment as separate steps. A payment can precede the completion window during a cutscene.
- Encounters includes spoilers. It lists current actors, loaded map definitions and identified story interactions. A conditional definition can be listed even if its actor has yet to appear. The scan does not run dialogue or spawn an NPC.
- Sources shows how many current entries came from each part of the game. Zero is normal before discovery.
- Flags identifies duplicate IDs, fallback identities, missing titles and inactive triggers. The old five-minute bounty timer lacks an NPC creation function and stays inactive. Existing generated quests run separately.
- Back to game returns to exploration.

## Places to check

| Location | What to try | Expected result |
| --- | --- | --- |
| Northern Tintagel | Start the Crucible. Leave partway through a wave and return to the host. | Resume brings back the remaining opponents. Finishing both waves earns 10 XP and Forge once. |
| Avalon | Accept the survey from the registry clerk. Retrieve the field case and speak to the clerk again. | The objective changes to a turn-in. Completion opens the registry at Copper and grants 10 XP. |
| Haven and Tintagel | Carry timber to the Queen. Try taking a bundle just before the construction stage changes. | The journal credits the bundle you took. Useful timber advances the work. Late timber can go toward repairs. Each hand-in earns 10 XP once. |
| Guild finale | After the elders fall, decline King's request, then use the portal. | The same offer appears there. Winning the final battle awards 10 XP, S-rank, Forge and Crown on first promotion. An existing S-rank character can answer Solgata's invitation without duplicating the cards. |
| Mapmaker | Accept a quest, turn it in and inspect the completed journal entry. | The receipt shows the scripted item quantity and XP. Inspecting the item leaves inventory unchanged. |
| Goblin Caverns | Compare the Treasure Snake's request and the separate Horn of Judgement gift. | The request uses the quest flow. The gift stays a gift. |

The release reuses existing encounters. No new random quest generator or autonomous NPC expansion is included. The registry covers current journal providers. It cannot exhaustively discover every conditional branch in an unloaded world or a future custom script.

## Verification scope

The automated checks use a headless game session with simulated rendering, voice and audio. They exercise individual interactions, travel, save and load, reward inspection, guild rules, and repeated claims. The 108-offer sample checks acceptance and refusal through the interface. Its completion test supplies simulated journal states to check the popup and duplicate-payment guard. It does not play all 108 adventures to the end. Local server checks cover startup and two independent socket sessions. Physical Android play and a live shared campaign remain unverified.

---

## Previous releases

# BattleMage / Runestones Online v202 r359 · The Serpent’s Due

Open index.html directly to play offline. For a local multiplayer test, extract all seven files into a fresh folder. With Node 20 or newer, run `npm ci` and then `node local-play.cjs`. Open the local copy named by the launcher in a separate browser profile. Keep your original save backed up.

## The Missing Apprentice

The Hermit gives one rescue objective. Defeat the Imp and let the Apprentice run up to you. His story takes priority over nearby loot, even if you already spoke to him. The completion window follows his account of the four Kings. It grants 10 XP and the Apprentice card, brings him into the party, and points you to the next step for the Emperor. A save between the battle and the conversation resumes the rescue without the obsolete Imp notification.

## The Treasure Snake

Fall into the pit in the Goblin Caverns and speak to the Snake. Advance the last line to see the offer. Both decisions return you to the cavern entrance. You can reconsider a refusal. Each of the seven original attacker positions counts once, even after respawn. The captive, his captor and returning goblins are outside this task. Return to the Snake for 10 XP, one Quest Reward card (38) and the passage out. A first meeting after the cavern is clear goes straight to the reward. Earlier paid saves keep their reward history. The Dark Bridge Snake still gives the Horn of Judgement (20) as a one-time gift.

## Custom server maps

Outpost commissions remain on the clerk’s board. The regular Adventurers’ Guild rates are F +1, E +2, D +3, C +5, B +8, A +12 and S +20. Only the first report per job type per character per UTC visit date adds reputation across maps. Repeat visits still award local renown and supply credits. The board shows the rate before acceptance and the credit after reporting. Rank trials and Avalon reputation are separate.

The leader’s commander quest keeps its own offer and completion window, with 10 XP, 20 renown and 30 supply credits. The server continues to supply the scenario, ranks and visit timestamp. Commission receipts and reputation use the character save. This limits repeated regeneration during normal play. It cannot prevent tampering with a local save.

## Independent NPC outcomes

If a letter arrives by post, the hall decides a petition or the printers settle their own business, the journal records the outcome without an unearned player reward. Player delivery, a personal vote, measuring both rails for a successful bench, and choosing an edition remain eligible for completion credit. Existing paid rewards are untouched.

The following sections are previous release notes. The r359 rules above take precedence.

---

# BattleMage / Runestones Online v202 r358 · The Emperor’s Charge

Open index.html directly for offline play. For local multiplayer extract all seven files into a fresh folder. With Node 20 or newer run `npm ci` and then `node local-play.cjs`. Follow the launcher's instructions. No live service needs to change for an offline playtest.

## Quest windows and the court

Advance the last spoken page to review an offer. Choose Accept or Decline. Inspect reward art by tapping it. Continue closes a receipt. Payment is recorded before the receipt opens. The shared reader now prefers one complete sentence per page and gives the Priestess more space for longer lines.

After the jail lesson, continue from the reward to the High Priestess’s request. Find the Magician, listen to his account and hear the offer to seek the Hermit. Ask the Hermit about the apprentice. Talk to the rescued Apprentice for directions to the Emperor. He needs both a finished game of stones and the false court defeated. Return to his throne to accept the campaign. Report one victory at a time or all four at once. Speak to him after the final report for the tower mission. Earlier saves with victories retain access.

## Guild and generated play

Board jobs use commission controls and their own payouts. The Elder’s personal promotion story and NPC requests use quest windows. In an invited server realm, look for the named quest giver at the ally camp. The guild clerk offers local commissions based on Adventurers’ Guild rank. If the leader has fallen, ask the clerk about the threat. The road traveller and riddler use the actual Elixir card.

The server has matching dialogue, rank and giver metadata. The following notes are the history of previous releases. The r358 rules above take precedence, especially for commissions, the tutorial follow-up and the main story.

---

# BattleMage / Runestones Online v202 r357 · A Game of Stones

Open index.html for standalone play. For a local server, extract all seven files into a fresh folder, run `npm ci`, then `node local-play.cjs` with Node 20 or later. Use the generated play-r357 file while the server runs. Back up character saves and existing server data first.

## The Court Gaol

The outer jail door and its two jambs now sit against the back wall. Walking into the door still takes you to Iron Gate. A save in the former recess loads one square clear of the new doorway.

The High Priestess and the Emperor wait for Next on the last page of their dialogue. Declining the lesson keeps the original skip path. Taking it grants the Fool card at the demonstration and the Lucky Charm at the end. The High Priestess can also offer the lesson at court.

The Emperor will mutter about stones after a refusal. Speak to him again when you are ready. Finish the duel and hear his reply to earn the Crown, the Emperor card and 10 XP. The Emperor joins you after either outcome. The impostors must be defeated and the duel resolved before he returns to the throne. Older paid duels stay paid.

## Quest rewards

Offers play Buff 2. A separate double chime accompanies Quest complete. The window lists rewards, lets you inspect them, and waits for Continue. It waits for dialogue, combat and cutscenes to end. A pending window can survive a save. Closing it never grants the rewards again.

The shared journal watches for newly completed quests. Existing scripted grants stay in charge of items. The window reports new inventory gains seen during the completion update. Hand-ins that clear the job immediately, including guild contracts and recurring supply jobs, report their own payment. The default completion award is 10 XP. Existing tower and siege awards retain their own values. Failed, declined and previously completed entries earn no new completion XP.

The client is based on r356. The existing server code, dependency lockfile and world data are retained. No external deployment is required.

---

# BattleMage / Runestones Online v202 r356 · The Fool’s Journey

Open index.html for standalone play. To run a local server, extract the entire archive into a fresh folder. With Node 20 or later, run `npm ci`, then `node local-play.cjs`. Open the generated play-r356 file while the server runs. Keep backups of your saves and server data. This release keeps the r355 server logic and dependencies.

## The Fool

Let him finish speaking or tap Next. His offer has two answers, Accept and Decline. Each refusal gives him another of his 13 original pleas. The same offer returns when you tap Next after that plea. He avoids repeating the last plea. Acceptance adds a single follower. The offer and tracker leave his purpose for you to discover.

## Runestones lesson

Each tap or advance key goes through one visible page at a time. The High Priestess speaks the current page and waits. Advancing early stops the current voice. Only the final page moves on to the next instruction, roll or demonstration. Two repeated prompts now take one pass each. The existing card interactions, completion rewards and class rules remain in place.

## Illustrated reading

Open The Fool’s Journey or Guild history from Gallery → Stories or from Lore in your journal. Both use the illustrated reading view. The chapter picker and arrows navigate the full volume. Opening a specific episode from the list takes you there directly. Opening a cover resumes your saved place. Use A− and A+ to adjust the text. At the end of each episode, tap Quest guide · spoilers for the original guidance. Opening a guide makes no quest choices. The stories themselves contain plot spoilers.

## Checks

Simulated controls covered 32 consecutive refusals followed by one recruitment, the tutorial from introduction through its closing reward, a page-by-page speech check, the 69 main and 39 guild episodes, their guides, journal entry points, saved position and other existing quests. Simulated speech and screen measurements do not verify live audio or layout on physical Android devices.

Prior release notes follow.

---

# BattleMage / Runestones Online v202 r355 · Quest Windows

Open index.html to play offline. For a local server, extract the full archive into a fresh folder. With Node 20 or later, run `npm ci` and then `node local-play.cjs`. Open the generated play-r355 file while the server runs. Keep backups of your saves and server data. The server logic and dependencies are unchanged.

## Quest offers

You can finish listening to the speaker before tapping Next. When the offer opens, the dialogue panel, speaker label, page controls and replies disappear. The scene stays visible. Tap a reward to expand its details, then tap it again to fold them away.

Accept and Decline are the only ways to answer. Escape and the controller cancel button can collapse reward details without answering or dismissing the offer. The quest journal retains its own Close and tracking controls. If a scene becomes invalid, the offer closes without committing a decision.

The Fool keeps his original lines and recruitment behavior, including another plea after a refusal. This update changes presentation and input only.

Earlier build notes follow. The Back action described for r354 has been removed.

---

# BattleMage / Runestones Online v202 r354 · Quest Windows

Open index.html to play offline. For local multiplayer, extract the archive into a fresh folder. With Node 20 or later, run `npm ci` and then `node local-play.cjs`. Open the generated play-r354 file while the server is running. Keep your existing saves and server data backed up. This release keeps the r353 server logic and dependencies.

## Listening and choosing

Talk to the Priest at the Moors Guild and select Become Priest. Read through the request about Fisher at Haven. You can let the voice finish and stay on the last page as long as you like. Tap Next to open the offer. Tapping Next during the final line skips the rest of that speech. Back returns to that page without committing. You can use Next again to review the offer.

The same behavior applies to single offers across the dialogue system. At a fork with distinct actions or jobs, select the relevant named choice to inspect it. Boards still use the posting you select. Journal entries still open from Quest window.

The centered window puts the objective and available rewards in consistent sections. Tap a reward to see details. Move the window with the dotted header or tap Center. The action buttons stay available while longer text scrolls.

The Fool still uses his original replies. Refuse and he asks again. Each plea waits for your input. His recruitment, the quests, payouts and save format are unchanged.

## Verification

Simulated phone input and voice playback covered waiting through the final line, skipping, rereading, reward inspection, dismissal, dragging and centering. A recruitment check declined the Fool three times and then verified a single escort. Additional checks covered trainers, guild tasks, settlements, field encounters, Mapmaker, the journal and saved progress. Physical Android audio, layout and a live multiplayer session remain unverified.

Earlier releases follow below. The automatic offer behavior described for r353 has been removed.

---

# BattleMage / Runestones Online v202 r353 · Quest Windows

Open index.html for offline play. For a local server, extract the complete archive into a fresh folder. With Node 20 or later, run `npm ci`, then `node local-play.cjs`. Open the generated play-r353 file while the server is running. Back up your existing save and server data before switching builds. The server logic and dependencies are unchanged.

## Quest windows

At the Moors Guild, talk to Priest and select Become Priest. Read through to Fisher’s request. The centered, movable quest window appears after the final page. Use the dotted header to move it, Center to reset or tap the reward to inspect its terms. Back returns to the conversation. View quest reopens the offer. A previously accepted favor gives a reminder.

Conversations with a single offer open the window automatically. Where several jobs or outcomes compete, choose the one to review first. Boards open it when you select a posting. The original quest actions run on acceptance. Existing requirements, progression and payout rules still apply. For the Fool, the two original answers lead to the original recruitment and pleading scripts. Back counts as neither.

Quest journal entries now have a Quest window action. It shows current information and offers tracking for active tasks. This also covers story chapters and discoveries that happen without an NPC asking the player to accept something. Reading a record does not start, finish or replay its quest. Mapmaker talk and defeat quests use the same window and project their existing progress flags into the journal.

No new quests were added. The r352 Aren pilot is retired from fresh offers. A saved order already in progress can still be turned in. Existing characters, trades and locations remain.

## Verification scope

The client was tested with simulated browser input, drawing and sound. Checks covered the Priest’s favor, repeated refusals and recruitment of the Fool, class training, guild and regional jobs, generated work, the quest journal and the illustrated reader. These checks sample quest paths. They do not verify every generated world, end-to-end multiplayer session or physical Android layout.

The development history below describes earlier builds.

---

# BattleMage / Runestones Online v202 r352 · A Call to Adventure

Open index.html for standalone play. For local multiplayer, extract the full archive into a fresh folder and keep a backup of your saves and server data. With Node 20 or later, run `npm ci` followed by `node local-play.cjs`. Open the generated play-r352 file while the server runs. Use a separate browser profile for testing. The server logic and dependencies are unchanged from r351.

## The Bell in the Fog

Talk to Aren, the rope spinner on the Moors Coast. Choose Day’s work and advance the conversation with Continue. This pilot applies to the coastal warning bell job. Existing work in progress keeps its saved stage.

The illustrated offer opens over the speaker. Drag the dotted heading with a finger or mouse, or focus it and use the arrow keys. Center restores the starting position. Portrait and landscape positions are stored separately when browser storage is available. Moving between downloaded copies or browser origins may reset local preferences.

Tap Ferryman’s cordial to inspect its effect and the delivery conditions. Back to quest restores the offer. Back returns to the conversation. Decline lets the speaker respond and leaves the work available. Accept records the existing job. The crew’s delivery choice still determines the reward.

## Illustrated books

Open The other hunter from the Moors Guild shelf to try continuous parchment pages, chapter drawings, a chapter selector, text sizing, a progress bar and a local bookmark. Use Shelf to return to that shelf or × to close. Skillbooks and recipes retain their study and learning controls. Drawings use a small set of reusable motifs. Books may also include their existing illustrations.

## Scope and checks

The separate dragon example is a placement demo. The game pilot uses The Bell in the Fog. Other quest families retain their previous interfaces. The standalone game does not import settings from a separate preview file on another storage origin.

Simulated browser checks covered the offer, reward inspection, backing out, refusal, a saved acceptance, supply handoff, buoy test, outpost payment of two cordials, a repeat visit, the Moors shelf, text size and a skillbook preview. Actual screen layout, touch response and performance on the Galaxy S9 and Pixel 9 still need device testing. Server startup is a local smoke check. Full multiplayer play remains unverified.

---

# BattleMage / Runestones Online v202 r351 · Market Day

Open index.html for standalone play. For local multiplayer, extract the archive into a fresh folder and keep a backup of saves and server data. With Node 20 or later, run npm ci and node local-play.cjs. Open the generated play-r351 file while the server runs. npm start launches the server directly.

## Trading on the road

Choose Shop when talking to Elin. The Buy and Sell tabs show your purse, pack counts, her potion supply and space for pelts. Her price is 10 silver, or 8 after a fur delivery. She pays 4 silver for a fur or 12 for an Ashfang pelt. Her six pelt spaces and four potions still belong to her route. Ask about the route from the greeting.

Village tables now put Shop on the first dialogue page. Freight, refunds, barter, food, fittings, regional equipment and local exchange follow the existing supply and demand rules. Settlement merchants also have a dedicated Regional trade counter for one or five units at the quoted total. The brewer at Nekhen sells from the batch at her vats. A caravan trader can offer equipment from the region of origin while travelling safely. Cargo held for a buyer stays on the manifest. Guards still give route reports.

## Conversations

The Hermit's apprentice story and the High Priestess's Fool demonstration now keep the actual speaker in focus. Scripted notices can identify the nearby NPC by map visit and actor identity. Off-screen portraits, card reveals and the original story actions remain available.

## Moors Guild

In first and third person, the renderer can finish the hall's floor, railings, roof and walls inside the existing footprint. It shades the timber by distance without tinting it the same color as the outdoor sky. The layered projection buffer on the Moors accommodates long diagonals. The entrance, side windows and gallery stay open. The normal exploration radius and character sight are unchanged.

## Verification and limits

Node and jsdom checks used simulated drawing and audio. A sweep of 21,600 directions from 60 ground and gallery positions checked for missing closed wall coverage. The highest sampled count was 43 layers. Targeted rays checked the approach, both ends, entrance, a side window, ceiling fog and discovery. Walks exercised all four camera choices. The Hermit and High Priestess tests checked the actual dialogue speaker and camera target. Shop tests exercised stock, discounts, stale taps, range, sale proceeds, a saved ledger, freight, refunds, local goods and beer. A synthetic caravan visit checked separation of trader and guard roles. Prior card-reader, library, Magician, summoning, Arena and Tactics checks also ran.

The original phone footage was a reference. Pixel output, frame times and touch feel on a physical Galaxy S9 and Pixel 9 still need confirmation. Server logic is unchanged. This release contains no new quest or reward. The illustrated quest offer is a separate design preview.

## Earlier release notes

# BattleMage / Runestones Online v202 r350 · The Guild Library

Open index.html for standalone play. For local multiplayer, extract the archive into a fresh folder and keep a backup of your saves and server data. With Node 20 or later, run npm ci and node local-play.cjs. Open the generated play-r350 file while the server runs. npm start launches the server directly.

## The Moors Guild

Take the west staircase to the upper gallery. The Traveling Storyteller wears the Sorcerer artwork and stands between the Elder and the King, near the library. All three stories are still available. The Mage trainer and Card Reader remain downstairs. The Legends case has moved one row back against the library cabinets beside the King. An older save inside the new cabinet opens in the reading aisle on the same floor.

## Card Readers

Everyone can request a one-card reading or a three-card spread and keep the drawn cards. Refine, Combine and Channel require Battle-Mage training. Characters who have earned Battle-Mage alongside another class keep access. Both the dialogue and shop check eligibility. The game checks it again before spending cards. Prices, recipes, experience and mastery rewards are unchanged.

## Performance checks

The renderer now reuses wall projection calculations, skips redundant texture lookups and avoids extra work on off-screen ISO tiles. Art and resolution settings are unchanged. The timing comparison below measures JavaScript in a Node and jsdom simulation at 360 × 740 with stubbed drawing and audio. The walk samples the same 11-tile aisle in both builds after 18 warm-up frames. Each test includes one world update per frame. The figures exclude GPU costs, real audio playback, touch latency and phone display timing.

Each pair is r349 / r350. Lower values are faster. The 95th percentile describes the slower frames.

| Route | Camera | Quality | Frames | Median ms | 95th percentile ms | Over 33.33 ms |
|---|---|---|---:|---:|---:|---:|
| Ground floor | First person | Detailed | 180 | 38.7 / 14.0 | 60.5 / 22.7 | 107 / 0 |
| Ground floor | Third person | Detailed | 180 | 43.5 / 14.0 | 58.5 / 26.1 | 139 / 2 |
| Ground floor | ISO | Detailed | 180 | 11.7 / 10.1 | 18.7 / 15.4 | 2 / 3 |
| Ground floor | Top-down | Detailed | 100 | 12.2 / 9.3 | 19.4 / 10.8 | 0 / 0 |
| Ground floor | First person | Light | 180 | 18.1 / 8.6 | 20.8 / 10.8 | 0 / 2 |
| Ground floor | ISO | Light | 120 | 9.3 / 8.0 | 12.4 / 11.0 | 0 / 0 |
| Upstairs | First person | Detailed | 60 | 45.7 / 7.5 | 59.7 / 12.0 | 58 / 0 |
| Turning | Third person | Detailed | 90 | 49.3 / 13.3 | 59.2 / 17.6 | 80 / 0 |
| Stationary | First person | Detailed | 60 | 46.4 / 13.2 | 75.3 / 14.4 | 60 / 0 |
| Outdoors | First person | Detailed | 60 | 19.2 / 6.9 | 30.6 / 11.7 | 1 / 0 |

A separate test compared 2,520 rays in the two versions of the wall renderer using identical geometry. The wall intersections and depth buffers matched. Other checks covered the upstairs reading positions, old saves on both floors, one- and three-card readings, blocked services and successful Battle-Mage transactions.

Physical Galaxy S9 and Pixel 9 testing remains open, including live music, Enhanced graphics and the exact route in the creator's recording. No online deployment is included.

## Previous release notes

# BattleMage / Runestones Online v202 r349 · Higher Ground

Open index.html for standalone play. For local multiplayer use Node 20 or later, run npm ci and node local-play.cjs in the extracted folder, then open the generated play-r349 HTML file while the server runs. npm start launches the server directly. Use a fresh folder for this release and keep a backup of your characters and server data.

## Calling allies on raised ground

During the fake Emperor's ambush at Tintagel, r348 could register a summon directly on the player at ground level. The Great Hall floor is six units higher. A summoned ally could remain buried, unable to see the imps.

Calls now look for a free, reachable spot on the caster's floor or a nearby step. The search checks support, headroom, obstacles, water, other characters and entrances. If a normal call fails, move a step and try again. The attempt leaves the call available. Allies already earned through a story event or carried through a map change can wait for room. The .hack//company command shows waiting companions.

Arena keeps its once-per-fight rule. Tactics keeps its own board rules and returns the party to the Adventure floor. Use the matching server for online play so other players see the correct supporting height on shared terrain.

## Playtest route

In the Great Hall, trigger the imp ambush. Try a Wolf and a second available call. Look for both companions on the stone floor, turn toward them, and watch them engage. Check the party again after crossing a doorway and loading a save. Physical Galaxy S9 and Pixel 9 rendering and live multiplayer playtests remain open.

## Previous release notes

# BattleMage / Runestones Online v202 r348 · The Four Kings

Open index.html for standalone play. For local multiplayer use Node 20 or later, run npm ci and node local-play.cjs in the extracted folder and open the generated play-r348 HTML file while the server runs. npm start launches the server directly. Use a fresh folder for the new release and keep a backup of your characters and server data.

## The Magician's account

Choose Listen when speaking with the wounded Magician in the Outer Dungeon. Tap to advance through the six lines. The camera follows the speaker in 2D and 3D. Skip dialogue jumps to the same charge and fade. The four kings close in before the story returns to the original follow-up conversation. The reenactment uses a level patch on its temporary board. It leaves the dungeon terrain intact. Loading an earlier save now restores the story flag from that save.

## Tactics

The result strip names both combatants and separates their final attack and defense rolls. The numbers include the modifiers used by combat. Breach indicates a successful strike or a broken wall. Block, Dodge, Ward, Resist, Parry and Debuff distinguish other outcomes. Dashes in place of totals indicate a wall strike with no opposed roll.

Tap the strip to pause and review up to 32 recent results, including counters and individual area targets. The tile beside each name identifies the combatant at impact. Pause the battle to bring the latest result back. A result remains available on the victory or defeat screen. Tap a displayed spell or skill name to examine its card. Tap the card to return with the previous pause setting.

The existing area thresholds, damage resolution, loot and server simulation are unchanged. Armorica's Ruined Keep and Dacia's Night Court remain on their respective overworlds.

## Previous release notes

# BattleMage / Runestones Online v202 r347 · The Night Court

Open index.html for standalone play. To run multiplayer locally with Node 20 or later, run npm ci and node local-play.cjs in this folder. Open the generated play-r347 HTML file while the server runs. npm start runs the server directly. Use the r347 client and server together. Back up existing saves and server data before updating.

## Dacia

Walk south from the upper market through the stone arch at (74,64). The Night Court now shares Dacia's ground. Side arches open to the forest at (57,78) and (85,78). A directory stands at (76,70). The three shops and the academy follow the world clock even under Dacia’s dark sky. Traders move up to the market from 19:00 to 06:00 and join the audience during Cherry's recital.

The recital hall opens at (71,77). The stage faces the central aisle. Leave through the north end and take either side street south to reach the private castle at (71,91). Walk into its stone doorway with an invitation. The sealed galleries and high chamber retain their own maps and story requirements.

If the watch turns hostile, leave through the arch and ask Mircea, keeper of keys, for safe passage at (71,59). The Silver Thorn investigation remains independent. Character-specific events and court schedules remain local to each player's story.

Old Night Court saves transfer to Dacia near the equivalent landmark. A blocked position moves to open ground nearby. The server also translates old court movement into Dacia positions. The Ruined Keep remains on the Armorica overworld as introduced in r346.

## Previous release notes

# BattleMage / Runestones Online v202 r346 · The Broken Ward

Open index.html for standalone play. For a local multiplayer session use Node 20 or later, run npm ci and node local-play.cjs, then open the generated play-r346 file while the server runs. npm start launches the server directly. Use the r346 server and client together. Keep a backup of your saves and existing server data.

## Armorica

The Ruined Keep stands on the north coast of Armorica. Walk through the south gate at (23, 14), the broken western wall or the eastern opening. There is no local transition. The quay lies southwest at (14, 22). The tower and challenge shield are on the eastern headland. The tower is solid. The eastern road offers optional travel to the Rhine. Haven's return landing is now beside its current boatman.

The Knight, guild work and boat service retain their story requirements. During the two waiting stages, leave the keep grounds and let one minute of exploration time pass. Exploring elsewhere in Armorica counts. Old map 33 saves move to Armorica and preserve the original keep's relative coordinates wherever the ground is safe. A blocked position moves to nearby open ground.

The local server uses the same ground and walls. The Knight's apprenticeship, companions at the keep and tower duel follow each character's own story. Night Court and underground areas retain their previous layouts.

## Previous release notes

# BattleMage / Runestones Online v202 r345 · At the Threshold

Open index.html for standalone play. For a local multiplayer session use Node 20 or later, run npm ci and node local-play.cjs, then open the generated play-r345 file while the server runs. npm start launches the server directly.
This package carries forward the complete r344 AoE fix distribution. Its older release notes and setup details follow below. Use the included r345 client and server together.

## Entrances in r345

Walk into the visible doorway to travel. Story locks still apply. The grey Iron Gate occupies the former landing sign square at (32, 21) in Tintagel. Approach from the east. The lower dungeon retains its separate inside bolt. The Ruined Keep and Night Court still use their existing interior maps.
Doors and cave mouths use fixed surfaces in 3D and ISO and a direction-aware map symbol in top-down view. The seven surface textures are cached locally. Generated passages use their return position and nearby walls for orientation. A narrow passage can use partial-width pillars to keep a path open.

## Archived notes

# BattleMage v202 r330 · The Ashen Road

Choose Battle → Tactics → Campaign → Map to travel the Ashen Road. Drills remain accessible anywhere. Server logic and world data match r329.

## r329 · The First Company

Choose Battle → Tactics → Campaign to form a company. Standalone matches remain available. Server logic and world data match r328.

## r328 · The Line of Fire

Choose Battle then Tactics to play Clear the field or Defeat the captain. Server logic and world data match r327.

## r327 · The Nine Fields

Choose Battle then Tactics to preview a new field or start a Classic match. Server logic and world data match r326.

## r326 · The Long Road Out

A shield prize goes into the pack if both hands are on a weapon. The DevKit includes combat records from the opening bout through both paths to freedom. Server logic and world data match r325.

## r325 · One Fighter, One Run

Arena shares the Adventure drop table. The fighter keeps physical gear condition, loadouts and crafting progress across rooms. Server logic and world data match r324.

## r324 · A Free Fighter

Once the giant falls, choose Victory and hear the verdict or take the road out. You can still collect spoils before you go. Prepare for voluntary bouts in the training yard. Server logic and world data match r323.

## r323 · The Giant

At the east gate enter the Sun Court, or challenge the giant beyond Dragon’s Hollow. Stay to collect your loot. The endings follow in r324. Server logic and world data match r322.

## r322 · The Broken Chain

Enter Dragon’s Hollow from the Old Aqueduct or the Chimera Pen. The outfall encounter ends before the giant fight. Server logic and world data match r321.

## r321 · The Keeper’s Pens

At the Old Aqueduct go through the northwest gate. Look for the keeper’s pay in the east wall of the Menagerie. Server and world data match r320.

## r320 · Under the Grates

Follow the drains north from the West Sluice to the Old Aqueduct. Server and world data match r319.

## r319 · The Deserter

Follow Rusk through the west grate to the watch fire. The floodgate marks the end of this chapter. Server and world data match r318.

## r318 · The Broken Bargain

After the Kraken, the guard offers a way out. This chapter ends at the two gates. All choices stay on the Arena fighter. Server and world data match r317.

## r317 · The Long Trial

A full Arena combat pass, including ward recovery, casting and Kraken balance. The server and world data match r316.

## r316 · The Kraken

Rounds 14 through 16 end with the Kraken. The server and world data match r315.

## r315 · The Drowned Ring

After the Mist Cave, rounds 10 through 13 take place in the Drowned Ring. The server and world data match r314.

## r314 · The Last Blow

Arena and Adventure share the updated combat display. Automatic sprite rendering can pause new GPU work during stalls. The Arena pause menu offers a frame meter. The server program and world data match r313.

New Arena fighters face nine authored bouts, beginning with a rabbit and a squirrel. Existing fighters stay on their original route. Continue using the same browser profile and origin. Server logic and world data match r308.

## Previous releases

# BattleMage v202 r308 · The Armorer’s Ledger

This package pairs the new client with the r306 server logic and world data. Keep the same browser profile and origin to carry your game forward. The single catalog supplies the Blackthorn Bow, including the Tintagel armorer and eligible Arena prizes. Your Arena rations are in Items. Watch the body of a winded foe for the moment it gets back up.

The prison trader visits every third prep round. Open the Arena menu to sell spare pieces and buy rotating stock. Only Arena silver changes hands.

## Previous builds

# BattleMage v202 r306 · Supper and Earned Trust

The guard brings supper to the Arena cell. The local checkpoint preserves his visit, your meal and any warning or request. Keep the same browser profile and origin. Server logic and world data are unchanged.

## Previous builds

# BattleMage v202 r305 · The Walk to the Door

The included client supports the Arena escort, the walk back after a win and the rear training dummy. Keep the same browser profile and origin for saved runs. The server logic, save keys and protocol are unchanged.

## Previous builds

# BattleMage v202 r304 · Practice Behind Bars

Use the included client for cell practice, visual defense cues and four stat points per new Arena win. The original save keys, server code and network protocol remain in place. Keep the same browser profile and origin to retain local saves.

## Previous builds

# BattleMage v202 r303 · Steel and Bone

Use the included client for physical hit effects, metal blocks, ward breaks and magic. The server code, network protocol and local save format are unchanged. Stay on the same origin to retain existing browser saves.

## Previous builds

# BattleMage v202 r300 · The Iron Door

Choose Battle → Arena. The guard visits your cell before and after each fight. The run and its records stay in browser storage. The server protocol and campaign format are unchanged.

## Previous builds

# BattleMage v202 r298 · The Crucible

The Arena runs locally, including when a shared server is available. Use Arena on the start menu to begin or continue. Client and local package updated together. The game server, protocol and campaign format are unchanged from r296.

## Previous builds

# BattleMage v202 r296 · An Hour in Town

Pair the standalone client with server 1.10.196. Journal → Travel → Places shows local notices and your current work order at discovered settlement tables. Away reports use a character’s existing offline workshop history. Multiplayer permissions, the wire protocol and the campaign format are unchanged.

## Previous builds

# BattleMage v202 r295 · Riders of the Gale

Use server 1.10.195 with the matching client. Shared enemies now report their altitude independently of the floor in a party encounter. The host controls their climb and checks contact. Wind changes local travel speed using live weather. The game keeps its existing movement protocol and save format.

## Previous builds

# BattleMage v202 r293 · On Borrowed Wings

Use server 1.10.193 with the included client for mounts and class forms. The connected player waits for the host to accept takeoff. A ride spends the same cooldown as the learned summon. Travel and combat use the existing adventure profile for character data.

## Previous builds

# BattleMage v202 r292 · Above the Wildwood

This build combines r291 flight crossings and r292 altitude controls. For connected flight use server 1.10.192 with the included client. The matching server validates open Earth edges, reads flight level requests and computes the actual height from its own timer. Old clients still use their original single-chart controls.

## Earlier builds

# BattleMage v202 r290 · On Gilded Wings

Use the included client with server 1.10.190 for connected flight. With the matching host, join the world before activating Winged Boots. The first flight is limited to the current outdoor map. Older hosts lack flight support. Schools and sea seal rewards still belong to the adventure save.

## Earlier builds

# BattleMage v202 r289 · The Lantern Shoals

This bundle pairs the r289 client and launcher with package 1.10.189. The server logic is identical to r288. Schools and sea seals belong to the adventure save. The host still checks connected dives, crossings and shared guardian attacks. Use a backup adventure for testing. The local launcher binds to loopback.

## Earlier builds

# BattleMage v202 r288 · Beneath the Sound

Pair this client with server 1.10.188 for submerged crossings. The host checks the two water columns and atlas connection and keeps the original breath deadline. Use a backup of your adventure when testing. The local launcher binds to loopback only.

## Earlier builds

# BattleMage v202 r287 · The Opal Gate

Use the included client with server 1.10.187. A shared guardian in the Moors uses the server’s underwater positions, strike timing and contributor records. Salvage and sewing stay in each character’s campaign. Back up existing saves and host state. Install with `npm ci` on Node 20 or newer and run `node local-play.cjs` to play locally. Hosting uses `node server.js` with your current configuration.

## Earlier builds

# BattleMage v202 r286 · The Drowned Bell

Use the included client with server 1.10.186. The host derives submerged height from known water columns and checks overhead clearance. Breath and rest limits are checked on move packets. The Hatti coffer pays once per local campaign. It uses the existing campaign save.

Back up your game and server data. For local play, use Node 20 or newer, run `npm ci` then `node local-play.cjs` from the extracted directory and open the printed file. Hosting still uses `node server.js` with the existing configuration. There are no new dependencies or credentials.

## Earlier builds

# BattleMage v202 r285a · The Gilded Deck

This art update pairs the new client and local launcher with the unchanged r285 server 1.10.185. Existing hosts running r285 can keep their server. Use Node 20 or newer, run `npm ci` and then `node local-play.cjs` for a local session. Back up your files and saves first.

## Earlier builds

# BattleMage v202 r285 · Between Stone and Water

Server 1.10.185 resolves the surface under a player on known maps, transmits ground and combat heights to nearby players, and checks intervening floors for sight and combat. Grounded combat uses map support, including the waterline. It does not simulate the full client jump arc.

Use this client and server together. Keep the previous files, save backups, secrets and persistent storage. To play locally, install Node 20 or newer, run `npm ci` and then `node local-play.cjs` in the extracted directory. Open the printed file. Hosting uses `node server.js` and your existing configuration. No dependency changes or new credentials are required.

## Earlier builds

# BattleMage v202 r284 · Hounds of the Northern Sound

Server 1.10.184 carries the original party hunters across successive outdoor regions. A mapped diagonal requires a clear approach on both sides. Both paths around a four-region corner must agree. Each wolf still belongs to the first room for respawns and rewards. The existing cap is three shared pursuers per party.

Use this client and server together. Keep the previous files, save backups, secrets and persistent storage. To play locally, install Node 20 or newer, run `npm ci` and then `node local-play.cjs` in the extracted directory. Open the printed file. Hosting uses `node server.js` and your existing configuration. No dependency changes or new credentials are required.

## Earlier builds

# BattleMage v202 r283 · The Howling Pass

Version 1.10.183 adds server-owned pursuit for groups of up to three wild enemies. Use the matching server for party play. Each visiting hunter has its own home room, native slot, current wards and reward identity. No new client authority or packages are required.

Keep the previous files and back up your campaign. For a local session use Node 20 or newer, run `npm ci` in the extracted folder, then `node local-play.cjs` and open the printed file. For hosting run `node server.js` with the existing configuration and persistent data. The local launcher checks the included client. Preserve your original secrets and server storage separately.

Lead nearby wolves across a clear part of the Moors north border. Keep moving past the entrance. Use `.hack//pursuit` and `.hack//crossing` in chat to inspect arrivals.

## Earlier builds

# BattleMage v202 r282 · Wind at the Crossing

Version 1.10.182 includes the matching client and local launcher. The server application and dependencies match r281. With Node 20 or newer, run `npm ci` in the extracted folder, then `node local-play.cjs` and open the printed file. For hosting run `node server.js`. Keep your old files and a campaign backup.

Try Light or Minimum in ISO, then turn while crossing the border north of the Moors. Open four-way corners on generated planets can carry diagonal shots. The one-pursuer rule for private travel and the separate online party roster still apply.

## Earlier builds

# BattleMage v202 r281 · A Horse Through the Mist

Version 1.10.181 ships the new game and a matching launcher. Server logic and dependencies match r280. Use Node 20 or newer. Run `npm ci` in the extracted folder, run `node local-play.cjs` and open the printed play file. Keep your old copy and export a backup before switching.

Visit the Moors stable at (69, 83). Open Journal → Travel and borrow a horse. The mounted stance belongs to the local character. Connected solo pursuits are private. Parties still use the server roster.

## Earlier builds

# BattleMage v202 r280 · The Far Meridian

The 1.10.180 package includes the matching client and local launcher. The game server code remains the same as r279. Use Node 20 or newer. Run `npm ci` in the extracted folder, then `node local-play.cjs` and open the printed play file. Keep the previous build and back up your campaign before switching.

Visit a market on the new Copper Road at Lunmere on Mercury. Open Caravan → Escort report on Day 1. For discoveries, open Journal → Travel. On a planetary chart, use Locate or Flag to center the globe. Only the separate teleport mode can move you.

## Earlier builds

# BattleMage v202 r279 · Where the River Turns

Server package 1.10.179 carries the r279 client. The game server logic and dependencies remain those of r278. To test locally use Node 20 or newer. Extract the package to a separate folder, run `npm ci` then `node local-play.cjs` and open the printed file. For hosting use `node server.js`. Preserve existing server data. Crossing repairs, route choices, freight and travel journals belong to the character's campaign.

## Earlier builds

# BattleMage v202 r278 · The High Ground

Server 1.10.178 packages the new tactics client. All rules and graphics for this mode run locally. Server logic and dependencies are unchanged from r277. Use Node 20 or newer, run `npm ci` and start `node local-play.cjs` in an isolated folder for local testing. Open the printed file. For normal hosting run `node server.js`. Preserve user saves and server data when switching versions.

## Previous build

# BattleMage v202 r277 · The Black Toll

The r277 client adds scheduled overland shipments. Each campaign owns its own cargo and road encounters. Server 1.10.177 builds on the December 20 Gemini 2.5 Flash-Lite update. After an authenticated creator sign-in, the matching tab can resume access within five minutes of a disconnect. This requires the same running server and the same character. The server relays a cosmetic boat flag to nearby players during the Saeon crossing. Stock, receipts and silver remain in the character save. Dependencies and model selection are unchanged. No save conversion required. Back up your saves and host data before switching versions.

For a local test use Node 20 or newer. Run `npm ci` and `node local-play.cjs` in this folder, then open the printed file in an isolated profile. This creates a local copy and local test data. Do not run this launcher in a production directory or with live credentials. Use `node server.js` for normal server operation.

The trace is off by default. Use `.hack//hunttrace on`, then `.hack//hunttrace last` to inspect the last three inputs and `.hack//hunttrace off` to erase them. It is local to this tab.

## Prior releases

# v202 r239 · The Lantern Ferry

Server 1.10.177 includes the matching client. Saeon ferry passages are individual. Players share existing movement messages. The boat, ticketless boarding and passage controls run locally. Back up host data before upgrading.

# v202 r238 · The Lantern Strait

Server 1.10.174 includes the matching campaign client. Road and swimming markers are local scenery. Navigation choices are temporary and personal. No new server messages. Keep a backup of the host data.

# v202 r237 · The Ash Road

Use server 1.10.173 with this client. The six marked routes belong to generated campaign terrain. Hosting rules, guest adventures, save format and messages are unchanged. Back up existing host data before updating.

# v202 r236 · The Chalk Trail

This package pairs the standalone campaign with server 1.10.172. Back up existing host data before updating. Local gathering paths are available at offline field village tables. The server protocol, logic and guest adventure are unchanged.

# v202 r235 · Glass Under Ash

The included client matches the standalone campaign. Use this archive with launcher 1.10.171. Back up your data before updating. Kiln work runs in offline campaign villages. The server logic, network protocol and guest adventure remain unchanged.

# v202 r234 · The Salt Furrows

The included standalone and hosted clients match server 1.10.170. Back up host data before updating. The new fields and foraging routines operate in eligible offline campaign villages. The server protocol, authored maps and guest adventure are unchanged.

# v202 r233 · The First Basket

This archive pairs the standalone campaign with server 1.10.169. Back up any existing host data before updating. The new village provision runs operate in offline campaigns with the r232 coastal layout. The server protocol and guest edition are unchanged.

# v202 r232 · A Cottage Beyond the Narrows

The campaign client in this archive matches server 1.10.168. Back up the host data and existing saves. Generated campaign villages use the new placement rules for fresh characters. Existing character layouts, the standard guest and the online protocol keep their previous behavior.

# v202 r231 · A Bell Above the Tide

Pair server 1.10.167 with the r231 campaign. The separate Moonwell Harbor file is a standalone offline edition with its own save. The existing online Moonwell destination is unchanged. Back up local saves and host data before updating.

# v202 r230 · Where the Footpaths Meet

Pair server 1.10.166 with the r230 campaign client. Newly created characters can find relocated tables and field paths in some generated villages. Older saves retain their layouts. The world protocol, host simulation and collision geometry are unchanged. Back up campaign and host data before upgrading.

# v202 r229 · Room for the Road

Pair server 1.10.165 with the r229 campaign client. This release adds an optional Mapmaker layout for new offline planet editions. Host simulation, campaign geography, protocol and saves are unchanged. Back up your campaign and host data before upgrading.

# v202 r228 · Beyond the Last House

Pair server 1.10.164 with the r228 client. The local Adventure command .hack//outskirts reports the nearest recorded footprint and a short dry walking survey. The server simulation and save format are unchanged. Back up your campaign and host data before upgrading.

# v202 r227 · A Crowded Crossing

Pair server 1.10.163 with the r227 client. Back up your game and host data before upgrading. Private expedition shots now follow Ashfang’s life between rooms, including across reconnects. There are no new server files. The optional .hack//crossing report is local to each player.

# v202 r226 · The Ashfang Hunt

Use server 1.10.162 with r226 clients. Back up your campaign and server data. Each private expedition on the Moors–Tintagel trail gets a shared hunt. One party member can win the pelt. The solo hunt waits while you are in a party. No new server files are required.

# v202 r225 · The Fur Road

Use server 1.10.161 with r225 clients. Back up your campaign and server data. On the Moors–Tintagel crossing, a private expedition shares a timed watch patrol. Merchant travel, payments and cargo stay with each character’s campaign. No new persistent server files are required.

# v202 r224 · Where Embers Fall

Pair r224 with server 1.10.160. Back up your campaign and server data. Fireball hits in supported Earth expeditions create short-lived embers on the host. They cannot hurt party members. A host restart clears those effects. Offline embers and planetary exposure grace resume from the character save.

# v202 r223 · What the Fallen Leave

Use the included r223 client on every peer with server 1.10.159. Back up both the player save and server data before upgrading. Outdoor expedition spoils belong to the selected recipient. Reconnect with the same character and browser save to finish a pickup. Equipment left from inventory is personal to that save.

# v202 r222 · An Arrow Ahead

Use r222 on each peer with server 1.10.158. Back up your campaign first. IV-A6c carries field shots during adjacent outdoor travel. The expedition server still validates hits in the current room and remembers recent ranged contacts through reconnects. Flight data is transient.

---

# v202 r221 · The Company We Keep

Use the r221 client on each peer with server 1.10.157. IV-A6b keeps the campaign roster local to its owner. The server clears old positions at a map change and accepts the new combat roster for that map. Keep a backup of the r220 client and saves.

---

# v202 r220 · A Wolf at Your Heels

Use the r220 client on each peer with server 1.10.156. IV-A6a adds a single pursuing enemy on qualifying outdoor crossings and an optional campaign record. Party encounters use server ownership. Back up the r219 client and saves before upgrading. Keep the same browser profile and file path.

---

# v202 r219 · Where the Ridges Meet

IV-A5 shares Earth elevations between the standalone client and server 1.10.155. Use the supplied build on every peer. The v202 packet and save formats remain unchanged. Keep a backup of the r218 client and save. Use the same local filename and browser profile for in-place upgrades. Try .hack//ground in Adventure chat.

---

# v202 r218 · A Road Without Doors

IV-A4 carries held movement and the camera through linked outdoor edges. In Adventure chat try .hack//stride after a crossing. Use this client on each peer. Server 1.10.154 and the v202 packet and save formats are unchanged. Back up the prior client and character, keeping the same browser profile and local path for existing saves.

---

# v202 r217 · The Near Horizon

Use the bundled client on every peer. IV-A3 adds local terrain streaming and a shaded view across outdoor borders. Server 1.10.154, the movement protocol and save format remain unchanged. Keep your backups, previous browser profile and local play path. Adventure chat accepts `.hack//stream`, `.hack//coords` and `.hack//edge north`. The terrain cache is temporary and contains no characters or saves.

---

# v202 r216 · Beyond the Pole

Use the included HTML and server 1.10.154 together on all peers. IV-A2 updates Earth border routing on both sides. The v202 movement packet and save keys stay the same. Keep your character backups, server data and existing browser storage. When updating a local play file, preserve the original file path and browser profile after backing up the old file.

Try `.hack//coords` and `.hack//edge north` in Adventure chat. Walkable polar crossings turn the traveler onto the opposite meridian. A blocked destination can still stop a crossing. Terrain loads and camera transitions remain regional.

---

# v202 r215 · The Far Meridian

IV-A1 adds a local border inspection command. Use the included client on every peer. The server logic, dependency lock and save schema are unchanged from r214. Back up existing saves and keep your old play file and profile. The browser can isolate local saves by file URL.

In Adventure chat, try `.hack//edge` or `.hack//edge east`. This checks the edge on your row or column at your current height. It cannot predict later occupancy, network holds or the route to that edge. Planetary Atlas jumps still require dry land. The next pass covers coordinates.

---

# v202 r214 · A Turn for Every Town

Keep your previous save and deploy the included files together. The server is unchanged from r213. The new clock applies to offline Adventure. It prioritizes the destination and shares the daily workload among workshops, mail and votes. No new login or model is required. The Mapmaker and free admin shop commands from r213 still apply.

---

# v202 r213 · The Open Vault

Use the included r213 client and server together. Keep your previous client, browser profile and data files. This server adds the shop permission check to protocol 1.10.153.

## r213 · Creator commands

The home screen offers Adventure, Battle, Gallery, Tarot and Settings. In Adventure chat, `.hack//edit` and `.hack//map` open the local Mapmaker.

From a safe spot in Adventure, enter `.hack//shop`. Search by item name or ID, choose a category, tap an entry, set the quantity and tap **Take free**. Each purchase saves to the active character. Cards go to Extra. Quest records have keepsake copies. A copy cannot complete an objective. Taking a unique Hallow moves the original from its current location. The shop also lists custom stacks carried by this character. It leaves ordinary shop prices and stock alone.

Anyone who has the standalone file can use its local commands offline. For connected play, run the matching server, join with the character and sign in as administrator on that connection. Set `SUNCAT_ADMIN_TOKEN` on the server to a private random value of at least 24 characters. Use the existing `.hack//login <token>` command only on your own trusted server. No token ships in this build. The server checks the session when the shop opens and again on each purchase.

---

# v202 r212 · A Place at the Table

Use r212 on all peers. Road votes run in offline campaigns. Server 1.10.153 is unchanged. Keep your previous client, art, server data, browser profile and saves. Local play writes play-r212-PORT.html. A change of path or browser profile may affect save visibility.

---

# v202 r211 · In Another Hand

Use r211 on all peers. The new conversations and apprenticeships are offline. Server 1.10.153 is unchanged. Keep your previous client, art, server data, browser profile and saves. Local play writes play-r211-PORT.html. A change of path or browser profile may affect save visibility.

---

# v202 r210 · The Days Between

Use r210 on all peers. Server 1.10.153 is unchanged. Town histories and reduced settlement work belong to offline campaigns. Keep your previous HTML, art archive, browser profile, save backups and server data. Local play writes play-r210-PORT.html. Moving a local file or changing browser profiles can affect save visibility.

## Earlier notes

# v202 r209 · Room for Two

Use r209 on all peers. Server 1.10.153 is unchanged. The two new local quests run in offline campaign towns. Keep your existing server data, art archive, HTML, browser profile and save backups. Local play writes play-r209-PORT.html. A different file path or browser can affect save visibility.

## Earlier notes

# v202 r208 · While the Ink Dries

Use r208 on all peers. Server 1.10.153 is unchanged. The new local greetings and paired replies run in offline adventures. Keep your existing server data, archive, game file, browser profile and save backups. Local play writes play-r208-PORT.html. A different file path or browser can affect save visibility.

## Earlier notes

# v202 r207 · The Spare Key

Use r207 on all peers. Server 1.10.153 is unchanged. Reflections belong to local offline adventures. Keep server data, archived art, your old HTML, browser profile and save backups. Local play writes play-r207-PORT.html. Browser and file path can affect save visibility.

## Earlier notes

# v202 r206 · A Voice of My Own

Use r206 on all peers. Server 1.10.153 is unchanged. The new conversations and commitments are local to offline adventures. Preserve server data, archived art, browser profile and save backups. Local play writes play-r206-PORT.html. Browser and file path can affect save visibility.

## Earlier notes

# v202 r205 · The Second Shift

Use r205 on all peers. Server 1.10.153 is unchanged. The new household decisions run locally during offline play. Keep existing server state, art archive, profiles, game files and saves. Local play writes play-r205-PORT.html. File paths and browser profiles can affect save visibility.

## Earlier notes

# v202 r204 · A Little Bird Told Me

Use r204 on all peers. Server 1.10.153 is unchanged. Gift, lesson and rumor memories use the local adventure save during offline play. No new server state. Preserve the original server data, archive, local files and save backups. Local play writes play-r204-PORT.html. The browser profile and file path can affect access to saves.

## Earlier notes

# v202 r203 · The Names We Carry

Use r203 on all peers. The server stays at 1.10.153. The new personal conversations are offline only. People notes travel with the local adventure save and have no new server endpoint. Preserve original server data, archived artwork, local files and save backups. Local play writes play-r203-PORT.html. File locations and browser profiles can affect save visibility.

## Earlier notes

# v202 r202 · The Breathing Hills

Use r202 on every peer. The server remains 1.10.153. The included client derives campaign terrain and gravity locally. Forecasts follow each character’s clock. Exposure, wildlife activity and protection are local. There is no shared storm clock. Preserve existing server data, saves and archived illustrations. Local play creates play-r202-PORT.html. Changing profile or local file path can affect access to browser saves.

## Earlier notes

# v202 r201 · The Two Mints

Use r201 on all peers. The included server remains 1.10.153. No server or dependency updates. Currency, local orders, buried works and freight use the existing per-character storage model. No shared player market. Keep existing server data, archived art and backups. Local play creates play-r201-PORT.html. Changing the browser profile or file path can affect access to saves.

## Earlier notes

# v202 r200 · Where the Road Ends

Server 1.10.153 is unchanged. Use the bundled r200 HTML on all peers for consistent site geometry. The local launcher creates play-r200-PORT.html. As with r194 wilderness, new encounters and claims belong to the character. No new server state or dependencies. Keep existing server data, art archive, old HTML and character backups. Browser storage may be path-specific.

## Earlier notes

# v202 r199 · The Glasswind Loom

Use server 1.10.153 with the included client. The workshop knows the same six linings and six seam materials on both sides. Keep your existing server data and separate art archive. Back up your character first. Browser file saves can depend on the original profile and path. The local launcher now creates play-r199-PORT.html.

## Earlier notes

# v202 r198 · The Starward Exchange
Use the matching 1.10.152 server for the three new ranged actions. Dependencies and campaign data are unchanged. Back up characters and keep the previous client. Browser storage for a local file may depend on its path and profile. The launcher now writes play-r198-PORT.html. Keep server data outside the release directory across upgrades.

## Earlier notes

# BattleMage r197 · The Inlaid Road

Open Items → Gear and choose an eligible unequipped piece to add an inlay. Two materials give different bonuses. Gear from watch posts and hollow shrines travels with the existing silver payout. Online loot still goes to the member chosen by the server. Keep the same browser profile and back up your character before moving files.

## r196 · The Open Atlas

Open Mapmaker in Adventure chat, then choose Quick build. New region makes a settlement with a trail and a dungeon. Tap the map or use the roster to edit someone. Playtest uses a temporary character. Backup downloads a project file for Open backup. Keep a copy before moving to another device. Editing and testing are local to this browser.

The server runtime remains 1.10.151. Keep existing server data and the separate artwork folder. This package updates the client and launcher checksum.

## Earlier release notes

# BattleMage r195 · The Watchmaker

Type `.hack//perf` in game chat to show local diagnostics. Drag the frame rate, minimize, reset, or close the panel. Measurements stay in the current tab. A missing browser memory counter is shown as unavailable. FPS reflects this device and the selected detail setting.

For an existing r194 host the only game change is the client. Server runtime 1.10.151, the campaign pack and dependencies are unchanged. This bundle also refreshes the local launcher checksum.

## Earlier release notes

# BattleMage r194 · Off the Road

N3 changes campaign planets in the Galaxy. Ask at a settlement table for news from another region. Follow local tracks or search the countryside for a hunting ground, a watch chest or a sleeping shrine. Stories have limited placements and any particular story may be absent. The campaign server and content pack match r193.

## Earlier release notes

# BattleMage r193 · Two Sides of the Fire

N2 changes how the client presents conversations, inspections, directions and rewards. Speak to both participants after finishing a field story. Use Where next? for the precise route. The quest journal still has the map objectives. At a home, ask about the song or find a songbook. The server, content pack, item values and save format are unchanged from r192.

## Earlier release notes

# BattleMage r192 · From the Bank

Stand next to water on safe ground. Tap Fish or press R. Wait for the float to dip, then set the hook and reel. Ease off during runs and steer against the pull. The rod is provided during fishing.

In Settings → Display turn on Floating damage numbers to see damage dealt to creatures. This starts off. The figures are damage points after defense, limited to protection lost. Blocked or zero-damage hits stay quiet. Selecting a monster shows only the marker. No rolls are posted to chat.

Use the matching server for damage amounts in shared battles. Existing r191 clients can ignore the extra receipt fields.

## Previous changes

In **.hack//atlas → Planet**, tap the regional map or globe on a generated world. The pin shows the landing. Choose **Teleport** to move. The ordinary atlas stays in browse mode. At a walking border, follow the directions if the way is blocked. Longitude wraps and the north and south poles remain limits.

Switch Tactics to **3D** for directional figures. Drag to turn the board and pinch to zoom. The original **2D** board is still available.

The field renderer reuses the minimap and reduces work in isometric view. No detail, audio or control settings need to change.

## Voice settings from r190

Workshop now shares English pronunciation, stress and transitions across NPC dialogue and singing. Punctuation shapes the pace and tone of speech. In harmonies the lead handles articulation and supporting parts soften their consonants. All synthesis runs locally.

NPC dialogue and Serenade retain their settings. Taliesin and Twilight of the Gods still default to Original. Choose Workshop separately in **Settings → Sound → Voices** or **Jukebox → Original songbook → Songbook voices**. Choices from r189 carry over. On an upgrade directly from r188 the two song choices reset once to Original.

## Serenade

Open **Jukebox → Serenade** and choose **Try voice**. Try the baritone and alto on the same verse. The demo uses a layered arrangement even when regular music is set to Simple. Workshop vocals run locally from the game code.

Automatic is now the default. Older settings stored Original / Light even if nobody had selected a voice. This build upgrades that value once. Pick Original / Light again to keep it. Saved named voices and audio levels carry over. This build continues from r185, including its Egret art.

## 59E.2 · Portraits and poses

Start with **Gallery → Cards → All**. Compare the King and Emperor, the Hunter and Scout, or Arthur and the two forest knights. Choose **Artwork** to see other prints of the same card. The updated Egret drawings use local shapes and colors. They work offline from the first launch. All print numbers, the r184 optional archive and the existing save format carry over unchanged.

The release contains the complete client and the existing multiplayer server. The archive described below remains a separate, optional download.

## Phase III · Card art after 59D.7

Open **Gallery → Cards → All**. Search by name or number. Use **Artwork** to switch editions and **Enlarge** to inspect the art. **Egret Art** and **Egret Extras** have drawings that work from a local copy on first launch. The original card and alternate prints keep separate inventory IDs. The release keeps the prior world, galaxy editor, and server version.

Review **Dancer** (#8000249), **Sword Dance** (#8001181), **Guard Dance** (#8001182), **Dancer’s Thrust** (#8001183), **Homeward Measure** (#8001294) and **Fire Spirit** (#8004625). The original pixel Fire Spirit (#4625) has a matching garment. The gallery’s 3D preview uses the same dark tunic as her in-world model.

## Optional historical art

The game is complete without the illustration archive. To offer the older paintings, extract the separate archive so that the folder `egret-archive-r183` sits beside `index.html` on the same static website. Serve the files as image/webp. Keep the folder name and the numeric filenames. The illustration directory belongs with the webpage, independent of the multiplayer service.

For example, opening Fool’s Egret print in a hosted gallery and pressing **View archive art** requests `egret-archive-r183/78500.webp`. **Return to Egret art** restores the drawing. The choice is temporary and applies to that gallery card. An unavailable illustration leaves the local art in place. Local file launches skip this control. A hosted page can show the control without the optional directory installed. In that case the first request will show a retry message. The archive contains 67 older illustrations and omits the reported Dancer and Fire Spirit pictures.


## Phase III · 59D.7 · One-click galaxy generation

Use **Mapmaker → Create → Generate Galaxy**. In Adventure you can open Mapmaker with `.hack//map`. A new galaxy is saved locally with a playable starting planet. Choose any solid planet card to open its editable globe. The arrows step through systems. Use **Home** for the first star, or enter a star number from 0 to 16383 and press **Go**. A climate filter finds matching systems.

Tap land or a settlement marker to edit a region. The **Map** tool edits tiles and actors in the current map. Use **↑ Galaxy** on the globe to return. **Open chart** opens the larger star chart. Select a star, choose **View system**, choose a surface planet and press **Edit**.

**Create → My galaxies** reopens a saved galaxy. To transfer a sky, expand **Galaxy backup & downloads** and choose **Download galaxy backup**. Use **Import galaxy backup** inside My galaxies on the other device. An editable galaxy backup and a playable single-planet HTML serve different purposes. Keep a backup before switching builds or browser profiles. The public host has not changed.

The galaxy index records the system and orbit layout using the seed and eight slots per star. Detailed town, route, NPC and quest data are generated on first use. An untouched world can be recreated. Changed planets and explicit saves use the existing Saved planets catalog, which allows up to 24 projects, 8 MB per project and 24 MB in total. Backups include linked projects, names and the orbit table. Complete unfinished maps before exporting. A full catalog or browser storage failure can block a save. Export your work before removing saved copies.

The r182 Adventure travel system stays separate. Creator edits do not publish to multiplayer. Gas and ice giants have no ground editor. Earth and Moonwell Prime remain campaign worlds when using the glass-tide seed.


## Pass 59D.6 · Travel to other planets

Use the r191 client for each player. For a local session, follow the local launcher instructions below. Server version 1.10.151 advertises orbit travel. The server computes the campaign landing from the orbit address and checks it again when the player arrives. The bundled server uses the same dependencies and storage paths as r181.

1. Start Adventure with a saved character. Stop on safe ground and finish any combat or escort.
2. Type `.hack//atlas` in chat. Choose **Galaxy**, then **View Sol system**. Pick **Mars** and **Land on Mars**.
3. To visit a distant system, tap the star field or use **Browse 16,384 stars**. Find site **256**, choose **View system** and try **Merreach**. Search accepts a star number, a known star name or a star address. Choose the planet after opening the system.
4. Walk toward the local guide. The ordinary Atlas shows this planet only. Use the debug command again to return to Earth or Moonwell Prime.

The surface generator runs in the client. It uses the campaign survey, local world recipes, region terrain and field encounters. It never needs AI credentials, a Creator draft or an external world download. Gas and ice giants remain survey-only. Field progress stays in the character save. Map identities are shared. Players should use matching clients.

Back up before updating. Keep the same browser profile and origin. The older r181 server can confirm the ordinary Atlas map handoff, but an old client cannot reopen an r182 planetary save. For rollback, use the old client and its pre-upgrade backup. On interrupted travel, check the message before retrying. If storage reports an error, preserve your backup.

## Earlier release notes

The following historical sections describe earlier builds and their compatibility at the time. Use r191 and the server version above for this release.

## Pass 59D.5 · Wider Earth population

Full-art build. Keep the same browser profile and origin to continue an existing character. Back up your adventure before updating. This release adds personal hunt progress to the normal save. Your existing server and campaign can stay online.

### Places to try

- **Dacia** — Take the estate road southeast from (62,42) past the recital notice at (71,53). The upper market is on the overworld. Six residents come up from the court at 19:00 and go below at 06:00. Use the clock even though the sky remains dark. During Cherry’s recital, follow the stairs at (74,64) and go north to the hall (50,39).
- **Cherry** — If the patron already took her, leave the hall by the south doors (50,41), circle the building, and take the private castle gate (50,21). Clear both galleries, break both seals and climb the north stairs. The star follows each step.
- **Kunlun** — Master Yan (46,38) and two disciples teach a bell strike for the local hunt. **Liangzhu** — Look for the School of the Sunken Jade near (37,54). A school form removes one ward from the leader. Come back after opening the chest for the school’s draught.
- **A hunt without directions** — Try the Shore of the Southern Ice, 66°S 90°W, map 2423. You can attack the pair without talking to anybody. The weaker one sustains two of the leader’s wards. Killing the leader first enrages the survivor and earns an extra 16 silver. Search the coffer yourself after both fall.

Hunts are personal to the character and work while connected or offline. Other players keep their own kills and rewards. Normal Atlas and debug Atlas keep their previous roles. For local play, use the launcher instructions below with a separate profile.


## Pass 59D.4K · Isometric performance

This is the full-art edition. Use the same save origin and browser profile to continue an existing character. Back up your save before switching builds. The server code, dependencies and world data are unchanged from r179.

To try the changes, select the overhead view, then choose ISO. Walk through Tintagel and turn near the stairs. Try the same on the east road out of Reedwake. The game keeps your graphics and music choices. There is no separate switch for the optimizations.

For local testing use the launcher instructions below with a separate profile. Existing servers can stay online. Both the matching campaign passage and the older Atlas route are available through the debug Atlas.

## Pass 59D.4J · Regional history

From Adventure, use `.hack//atlas` → **Galaxy**. On a server with the same campaign, travel uses the existing signed-in passage. On an older edition, **Online · Atlas travel** uses regular map travel and checks that the server has moved you before saving your landing. A rejected ticket never triggers an automatic second attempt. Offline travel uses the existing local checkpoint. Finish combat, escorts and custom map visits first. These controls remain in the debug Atlas.

To find a burial, look for a fallen tower, ruined ferry, belfry, pithead or other relic. Inspect the site to record the local mint mark. Open the stone with that emblem for silver. Break the seal beneath the coins if you want to fight the guardian for equipment too. A false grave wakes the stronger guardian immediately. Defeat it, then search at the true mark. To follow an old lead, open the journal. A settlement watchfire also lists the local ruin under **Read tracks**.

Each people has three possible fragments of one event. Read them in order by selecting **Fragments** at a ruin. The first burial you collect after finding all three pays 18 more silver. Alternatively, return to an emptied ruin after dark and choose **Read by moonlight**. This reveals any missing fragments and the same one-time purse. These discoveries, claims and fights belong to the individual character.


## Pass 59D.4I · Playable sword-and-sorcery adventures

Look for a cart with a torn pennant. Inspect it and choose **Follow the blood**. The red tracks lead past a charm to the lair. **Read tracks** at the watchfire also lists the wreck. On open ground a warning sounds near the den. If you keep walking toward the gold, the beast wakes. In tight quarters, use **Wake the beast** at the lair.

A stone heart feeds two of the beast’s four wards. A bone whistle calls a scavenger after the first kill. Twin masks bind two hunters to the same hoard. Break the charm for a lone, weaker beast. Leave it whole for 12 more silver and a second draught. You can also go straight for the lair.

After the last kill, search the hoard. **Loot** takes the whole payroll. **Banner** spends 18 silver out of the find to open the road. You keep the rest and the draughts. The red banner marks the old wreck. Trade at that settlement’s supper table for an extra daily meal and cargo load, both 1 silver cheaper. These choices belong to your character.

On Moonwell Prime cross east from Reedwake into Lunmere at y=93. Find the wreck at (9, 90), then look for the twin masks at (21, 97). On Earth, look for the White Butcher in the Boreal Sea, map 2000. The wreck lies at (54, 53).

Keep the same browser profile and origin. Back up your existing save and server data before upgrading. This is the full-art release.

## Pass 59D.4H · Regional beliefs

Find a shrine beside an outdoor settlement. The local worker can tell you the custom. **Read tracks** at the watchfire or look in the journal under **Available** for directions. After dark a lantern walks the old path.

Observe the rite and follow the lantern to a vault. Rob the shrine for a richer hoard and its keepers will wake. You can inspect the offer before you commit. A failed guess leaves you free to try again. At night even a first theft wakes two keepers.

The next settlement of the same people remembers your most recent claim. Honor a shrine and you can call the guide directly. After a robbery the dead defend later shrines in pairs until you honor another of those people's shrines. Each vault pays only once per character.

On Moonwell Prime, go east from Reedwake to Lunmere. Look for the Ferry of Bones at **(6, 77)** near Bran's fire. In the Everlasting Southern Ice on Earth, try the Bell of the Lost at **(38, 54)** on map 2445.

Keep the same browser profile and origin. Back up your save and server data before upgrading. The full artwork is included.


## Pass 59D.4G · Local training

On Moonwell Prime, follow the east road from Reedwake into Lunmere. Find Bran, the tide tender, near (6, 80). Choose **Train** and **Begin**. Your journal lists the lesson under **Train · Drowned Star**. The watchfire's **Read tracks** option also points to the local teacher.

Walk onto the blue mark, then the gold one. Inspect the stone, call the guardian and defeat it. Return to the grave to collect your silver and a flask. Once you know a sign, you can recognize other cairns of its kind and challenge a stronger guardian for double treasure. Every grave pays once. Leaving during a fight restores the guardian at full strength when you return.

At a campfire, select **Field brews** to make more of any flask you have learned. Use **More** when the fire has a second page. Watchfires supply directions to local ingredients.

The seven arts are personal to your adventurer. Keep the same browser profile and origin when upgrading, and back up your save and server data first. This edition includes the full embedded artwork.


## Pass 59D.4F · Local trade and supply

At an outdoor settlement's supper table, choose **Trade**. If the evening song is on offer, use **More** to see all choices. Buy a load, check **Freight** in your journal, and use Trade at another settlement to sell. There is one cargo slot. A table takes one import per game day. The original table refunds your purchase if you bring it back. Keep a finished workshop project in town to improve its stock and prices.

In Lunmere on Moonwell Prime, try the table at (7, 83). A storm lamp costs 5 silver at an ordinary table. Cross the southern border at (9, 99) and take it to Orum (37, 55) for 10. An optional local predator bounty can add 4. A supplied settlement gains a load and an extra meal, and charges 1 silver less for each until midnight. Your character keeps their trade and quest progress while travelling online or offline.

After Cherry vanishes, leave the stage through the south doors (50, 41). Circle outside to the private castle gate (50, 21). Break both gallery seals, then take the northern stair. Each stage directs you to the next objective. Music drops to at most 15% during NPC conversations and returns to the current setting afterwards. The cast has more regional outfits, including a distinct shawl for Cherry’s mother.

Back up your save and server data before upgrading. Use the same browser origin and profile. All seven files, including the full artwork, are in the server archive.


## Pass 59D.4E · Professions and daily work

In Adventure, watch the daytime work round at an outdoor settlement. The residents take their posts between 08:00 and 17:00. Talk to either worker, use a bench directly or choose **Day’s work** at the table. If the table says **Collect share**, that option also opens the project. For an outdoor camp without houses, begin at the table and finish at the existing workstation.

Pack one portion of the requested food for the first worker. They give you a piece for the other bench. The order carries it in your journal. Try the finished piece and solve the problem you observe. You can try again without losing materials.

Keep the work here to improve daily provisions after deliveries, or take it to the local outpost for two portions straight away. Use **Leave delivery** at the outpost and confirm the handover. A camp without houses gives one portion immediately for keeping the work. There are no automatic collections while a map is closed.

Try Lunmere on Moonwell Prime. Ona makes the wick at (10, 84), Perrin fits the glass at (8, 85). The supper table is at (7, 83). Travel directions and earlier play notes follow.

Back up your save and server data first. Keep the same browser origin and profile. The seven files include the full client and its artwork.

## Pass 59D.4D · Walkable settlements

In Adventure, follow the paths near an outdoor watchfire. Walk through the open door, meet the family, read their songbook and knock twice at the supper table. Stay through dusk to see the neighbours gather, or call them early. Try singing the last line. A wrong guess lets you hear the answer and try again.

In Lunmere the supper table is at (7, 83). The doors are at (11, 83) and (7, 86). The covered workstation for The Split Weir is a short walk north. You can walk into the houses and back out without switching maps. The smallest camps keep an outdoor table and work shelter.

The supper gathering lasts for this visit. Existing quest and work decisions remain in the adventure save. Use the same browser profile and origin. Back up saves and server data before upgrading. The seven files include the full artwork. Earlier play notes follow.

## Pass 59D.4C · Regional cultures and residents

In Adventure, find an outdoor watchfire. Choose **Local work** with the nearby resident. The worker and the workstation both let you help, even if the worker is away from the bench. Your original story and the local request have independent journal entries. Check **Available**, then **Active** or **Mini**.

Try **The Split Weir**. On the route from Reedwake described below, find Mori at (5, 80) in Lunmere. Ask about local work. Visit Bran or the tide baskets at (7, 80). Decide whose needs to meet first, or check the reed float near (68, 92) and bring one portion of wild greens. Tide greens grow at (4, 76).

A kitchen serves a regional dish and opens one-for-one exchanges of a local ingredient for another portion. Each serving restores a ward. Protecting the beds reduces new light harvest timers to one minute at that site. A full harvest still takes eight minutes. A third outcome can unlock both benefits. Decisions, reputation and items stay with the local character save while you play online. Other players can choose differently.

Loading an adventure now resets the movement target to the saved position on every map. This prevents a first step from starting at the map entrance.

This is the full embedded-art client. The server code and data format are unchanged. Keep the same browser profile and origin. Back up saves and server data before upgrading.

## Food and wildlife from Pass 59D.4B

Start in Adventure and look for an outdoor watchfire. Select **Read tracks** for food and recent animal signs. Stand beside a plant and use **Gather**. Pick one for a two-minute recovery, or take three and wait eight minutes. Inspect a picked plant to check the time remaining. Cook the ingredients using the existing cooking workshop. The fire's other actions work as before.

See the Reedwake route below to try it online. On reaching Lunmere at (1, 93), head north to the fire near Mori. Check the tide greens near (4, 76). Animals also feed on these patches. Watch from a few tiles away to see them forage.

Both online and disconnected adventures use the same terrain layout. Each character keeps personal food and regrowth in that browser save. These patches do not use shared server harvesting. The existing online encounter system retains control of actors that it manages. Server code, dependencies and the server data layout are unchanged. Export a backup before upgrading. The r181 archive includes the full-art client.

## Overworld encounters from Pass 59D.4A

Use the full r181 client for each player. This release preserves the r169 server, storage paths and protocol. Back up the save and server data before switching. The generated encounters are personal to each adventure. Two people can travel together and choose different outcomes. Never overwrite a live server data directory with a test profile.

To find one in Moonwell, open `.hack//atlas` and choose **Galaxy → Moonwell Prime → Teleport to Reedwake**. Follow the east street at y=13, turn south around x=70, then east at y=93. Cross the edge on foot. In Lunmere, walk north toward the watchfire around (5, 80). In the quest log, look under Available for a lead. Accepted stories appear under Active and Mini. Return to Earth from the same travel menu.

Look for fires and residents on Earth as well. On suitable ground, a story can start with a person or a clue. A longer search can open another ending. Choices, journal entries and silver are saved with the character in that browser. You can use the fire while travelling. Finished sites can offer a bed. No need to open the editor. These encounters do not change which planets are open for campaign travel.

## Open streets from Pass 59D.2

Use the same r181 client for all players. Server code and the campaign protocol are unchanged from r168. Back up before switching. In Reedwake follow the street at y=13 east past x=60. Turn south on the track at x=69 and head toward the fields. Cross the outer region boundary where the adjacent ground is open.

Six Moonwell settlements and compatible single-town planet cells use the physical terrain layer in campaign and planet play. The old town ID and interior tile coordinates remain canonical. Old surface saves inside the new footprint or on incompatible terrain move to the southern lane. Old clients still see the smaller town, so avoid mixed versions. Existing wild-area and ruin excursions, multi-site cells, custom slab layouts, oversized maps and plans without two clear streets keep their old connections. The project editor still works on the original town footprint.

## Pass 59D.1 • Shared travel

Install the included server.js and index.html together. Existing paths, character storage and dependencies are retained. No new cloud service or API key is required for this feature. Back up saves and server data before updating. If the online button reports a version mismatch, verify the running server and reload the client. Deploy the server first when updating separately.

1. Enter Adventure as a signed-in character and stand on safe ground. Type `.hack//atlas` in chat. Choose **Galaxy → Moonwell Prime → Teleport to Reedwake**.
2. A second signed-in character on the same server can follow. Each traveller chooses their own destination. Players on other maps have no visible body here.
3. Return via **Galaxy → Earth → Teleport to The Moors**, or use the amber stone beside the landing while online. Leave combat and finish escorts before travelling.
4. A save reload uses the original browser profile. The campaign remembers guest access independently of the Stillwater story. Online presence is shared. Character progress still relies on local storage. Editor-created galaxies and exported adventures remain separate.

The server checks sign-in, campaign version, source map, destination, combat and active state. Each short-lived travel approval belongs to its socket. The two campaign landings come from server data. Existing ordinary movement continues to rely on client coordinates. A lost acknowledgement triggers a return attempt using the local departure checkpoint. If a storage warning appears, preserve your save before continuing.

## Existing graphics and controls

In 3D, sky and surface lighting now follow the clock at Five Waters, on the open Moors, in ordinary atlas regions and on generated planets. Look for timbered buildings in frontier towns and leafy tree crowns on the atlas in 3D. Choose Settings → Controls & display → Ground detail → Textured for trial 3D ground on the Moors, the Five Waters approach and generated planet surfaces. Classic returns on reload. WebGL 2 walls remain optional. Canvas remains the default. Select the alternate wall renderer under Settings, Controls & display for this session only. No acceleration is guaranteed. Save a backup and retain the old client and profile before switching. Some browsers isolate saves by file path. A new local launcher file may open with empty storage.

## Adventure controls

Settings opens on Play. Scroll to How to play for Touch, Keys and Pad. Use A to choose and B to go back with a standard gamepad.

## Linked maps

Open a generated sky. Tap the marked star and choose Edit on its built planet. Choose a region, town and building. Use Back to return to the same part of the map.

## Galaxy and fishing

Enter .hack//map and tap Generate Galaxy. Play tests the first town with a temporary character. Edit opens the planet. Download the playable HTML to keep a separate adventure. While fishing, tap Hook, then hold to reel and slide to steer. Stop closes the controls.

## Mapmaker

Enter `.hack//map` in Adventure. Choose Create to generate a world for offline review. Edit opens maps and NPCs. Use Advanced for seeds, installed adventures and exports.

## Try a shared region on one computer

1. Extract this folder. Use Node.js 20 or later. In this folder run `npm ci` to install the locked dependencies. Installation needs package access or a populated cache.
2. Run `node local-play.cjs`. Keep the process running and wait until it reports that the server has started. The default local port is 3000. Set BM_LOCAL_PORT to another unused port above 1023 if needed.
3. Open the generated **play-r191-3000.html** in a separate test browser profile. Use a second independent profile to play as a different character. The launcher leaves the original index.html alone, points the generated file to the local Socket.IO server and binds the server to the loopback address. No AI key is needed. The existing Suncat services can log offline warnings.
4. Start Adventure. The Earth routes include Rainwood Crossing. For a shorter route, use **Create → Open project** in Mapmaker. Load **BattleMage-r133-The-Living-Trails.json** and choose **Open as project**. Install it through **Project & export** and choose **Reed Haven — Wilds** in **Installed adventures**. Use the same map version on both clients. Look for the shared tracks message and check **Travellers & parties**. A herb gathered by one traveller disappears for both. In Reed Haven, wildlife can also eat a nearby plant.
5. Stop the process with Ctrl+C. Keep the **local-play-data** directory and use the same client paths and browser profiles next time. Character progress is also stored by the browser. A private window loses local data on close. Browser handling of local files varies.

## Existing environments

The included **index.html** is identical to the standalone r191 release. It retains the game's existing public server address. The public service was not changed by this release. The launcher generates a separate local copy. Run the launcher from a clean test directory with no credentials configured. Never distribute your local-play-data, .env or browser saves.

For a managed deployment, compare the included server.js with your actual private server before updating. This bundle derives from the r90 server with the r124 counsel adapter. It carries forward the original package.json, package-lock.json and application endpoints. The dependency package version is unchanged. Back up the online file, Suncat memory and authentication data together with your existing browser saves. Run a single writer on persistent storage. The server honors BM_ONLINE_FILE, SUNCAT_MEMORY_FILE, SUNCAT_AUTH_FILE, BM_BIND_HOST and PORT. Serve the game separately and set window.BM_SERVER_URL before the Socket.IO loader for a different endpoint. The legacy server defaults to all interfaces when invoked directly. Prefer the loopback launcher for testing.

The server validates the regional catalog and owns slot generations, deadlines and competing claims. Movement, stats, gathering skill and most inventory data continue to depend on clients. Shared play is appropriate for controlled trials. Review authentication, abuse controls, public exposure, networking, backups and save reconciliation before a wider rollout. Older clients can connect through their existing protocol. They remain outside the regional simulation.

## Planet proposals

Open **Create → Planet designer**. Build offline without a key. For optional online design, use a registered character on this host with its existing Gemini provider and budget configured. The new POST /api/planet-proposal/v1 handler has no tools or publication rights. It receives the idea, seed and game authentication. Only the idea and seed go into the model payload. Do not put private information in either. Local drafts are outside shared regional simulation. No deployment is required for offline creation.

## Offline editions

Open a local planet under **Advanced → Saved planets**. Open **Towns & edition**, select **Review edition** and resolve any errors before downloading. HTML exports are independent offline files. They are never added to the shared server roster. 

The separate Moonwell HTML remains an independent offline game. For shared travel to Moonwell Prime, use the included index.html and the r168 server with your Earth character.

Earth magic is offline only. Player-built stone is stored in personal saves. The server has no construction protocol.

## The Crown of Worlds

In an offline Earth adventure, follow the fallen leaf at (8, 10) in Stillwater. The amber arch at (49, 93) returns to the hall. This visit uses local saves.

## The Wind Choir

From the south ring, climb north at (49, 48). Return along the same wood or take the east root. This is an offline passage.

## The Heartwood Stair

Offline Earth campaign only. Climb north to the door at (50, 36) in Crownmere. Every blue stair can return to the exterior.

## The Starling Court

Offline Earth adventure only. Release the seed on ring 24, then choose Follow the star. The southern arch in the court takes you back to Crownmere. The two new mirror routes use the Earth save.

## The Glass Orchard

Offline Earth adventure only. Look for a field report called A pear in the snow. Progress belongs to your Earth character. The vessel is grounded.

## The Lunar Bell

Offline Earth adventure only. Once the trees flower, speak to Tovan. The small tender can reach a lunar station. The main vessel stays grounded.

## The Star Plate

Choose **Create → Explore galaxy** in Mapmaker. Galaxy seeds affect only the preview. The offline campaign plate is in the orchard sky archive after the lunar story.

## The Star Compass

Choose **Create → Explore galaxy** in Mapmaker. Galaxy seeds affect only the preview. The offline campaign plate is in the orchard sky archive after the lunar story.

## The Glass Orrery

Select a star and choose View system. Orbital motion is a local display. It changes no character or server state.

## Worlds Within Reach

Select a surface planet in the orrery. Generate world prepares a separate offline adventure and an editable project. No server-side installation or shared travel is involved.

## Planet travel

In online or offline campaign Adventure, type `.hack//atlas` and tap Galaxy. Choose Earth or Moonwell Prime and press Teleport. The full client here includes all card art.

## Isometric view

The isometric renderer reuses artwork during each frame and skips offscreen drawing. The zoom and camera controls stay the same.

## Arrivals

First-person views start at the new floor height. Road arrivals with an assigned heading now face that way immediately. 

## Graphics

Settings → Graphics offers Automatic, Detailed, Balanced, Light and Minimum. Automatic adjusts to sustained load. Minimum caps visuals at 30 FPS. The stored quality choice is unchanged.

## Universe catalog

Pins and kept editions stay in browser IndexedDB for the Earth game. Back up from Creator before changing devices. The backup excludes character saves.

## Suncat in the galaxy

Use Create with Suncat in the Creator galaxy preview. Offline design uses the embedded generator. The optional online button requests a single proposal from the existing authenticated service. A build, download or catalog write always requires a separate local choice.
