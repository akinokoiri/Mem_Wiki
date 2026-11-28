---
layout: page
sidebar: false
pageClass: ink-archive mem-home-page
title: "Mangem Reborn: Gospel & Masque Wiki"
description: "Don't Starve Together mod reference for Mangem Reborn: Gospel & Masque — forms and Soul mechanics, dedicated Collar slot and 8 Dreadsaw forms, exclusive bosses and followers, in-game guidance, and server settings."
---

<script setup>
// The hero field opens the same local search as the nav button.
const openSearch = () => document.querySelector('#local-search button, .VPNavBarSearch button')?.click()
</script>

<div class="mem-home">

<section class="mem-home-hero" aria-labelledby="mem-home-title">
  <div class="mem-home-masthead">
    <h1 id="mem-home-title" class="mem-home-title">
      <span>Mangem Reborn</span><span class="mem-title-colon">: </span><span>Gospel &amp; Masque</span>
    </h1>
    <p class="mem-home-tagline">Don't Starve Together mod reference for Mangem. Beast Form and Out of Body Experience, dedicated Collar slot and eight Dreadsaw forms, two exclusive bosses and various followers, plus full in-game and server configuration.</p>
    <button type="button" class="mem-home-search" aria-label="Search Wiki" @click="openSearch">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.6-3.6"></path></svg>
      <span>Search mechanics, items, skills, follower tactics, or settings</span>
      <kbd>Ctrl K</kbd>
    </button>
  </div>
  <img class="mem-home-portrait" src="/mem_card.webp" alt="Mangem portrait" width="403" height="592" />
</section>

<nav class="mem-home-tasks" aria-label="Start by goal">
  <article class="mem-task-card is-start">
    <a href="/en/mechanics/quick-start" class="mem-task-heading">New Players · Quick Start</a>
    <p>Start with early pacing, Beast Form and detachment, Second Person guidance, key hints, and starter skills.</p>
    <div class="mem-task-pills">
      <a href="/en/mechanics/quick-start">Quick Start</a>
      <a href="/en/mechanics/interface#key-bindings">Keys &amp; Guide</a>
      <a href="/en/mechanics/skilltree">Skill Tree (28 Skills / 7 Awakenings)</a>
    </div>
  </article>

  <article class="mem-task-card is-reference">
    <a href="/en/mechanics/whats-new" class="mem-task-heading">Returning Players · What's New</a>
    <p>One-page index of rework changes, terminology renames, removed mechanics, and legacy save backups.</p>
    <div class="mem-task-pills">
      <a href="/en/mechanics/whats-new">Change Index</a>
      <a href="/en/mechanics/whats-new#renames">Rename Reference</a>
      <a href="/en/mechanics/interface#in-game-settings">In-Game ESC Settings</a>
      <a href="/en/mechanics/symbionts">Symbiotic Brightshade &amp; Understudy's Masque</a>
    </div>
  </article>

  <article class="mem-task-card is-lookup">
    <a href="/en/mechanics/equipment" class="mem-task-heading">Combat &amp; Config Lookup</a>
    <p>Jump straight to core equipment, the ink status bar, follower slots, and server difficulty presets.</p>
    <div class="mem-task-pills">
      <a href="/en/mechanics/equipment#def-封印项圈">Seal Collar</a>
      <a href="/en/mechanics/equipment#def-电锯惊魂">8 Dreadsaw Forms</a>
      <a href="/en/mechanics/statuses#status-bar-guide">Status Effects</a>
      <a href="/en/mechanics/followers#follower-lifecycle">Follower Slots</a>
      <a href="/en/mechanics/settings#难度预设">Difficulty Presets</a>
    </div>
  </article>
</nav>

<section class="mem-home-polarity" aria-label="Lunar and Shadow content">
  <div class="mem-polarity-col is-lunar">
    <h2>Lunar Branch · Boss, Beacon &amp; Symbiont</h2>
    <a href="/en/mechanics/yue" class="mem-polarity-item">
      <img src="/icons/icon_mem_yue.webp" alt="" width="32" height="32" />
      <div>
        <strong>Mangelune</strong>
        <p>Pure lunar boss with Lunar Rift buffs, Gestalt Erosion Zones, melee rage, and a 54-second near-death countdown.</p>
      </div>
    </a>
    <a href="/en/mechanics/yue-pet" class="mem-polarity-item">
      <img src="/icons/icon_mem_yue_pet.webp" alt="" width="32" height="32" />
      <div>
        <strong>Friendly Mangelune &amp; Guidance Beacon</strong>
        <p>Command wheel, timed melee mode, and airdrops after equipping Enlightened Crown.</p>
      </div>
    </a>
    <a href="/en/mechanics/symbionts#共生亮茄" class="mem-polarity-item">
      <img src="/icons/icon_moonaligned.webp" alt="" width="32" height="32" />
      <div>
        <strong>Symbiotic &amp; Depressed Brightshade</strong>
        <p>Slot-free plant guardian that cares for farms and infects wild Brightshades.</p>
      </div>
    </a>
  </div>

  <div class="mem-polarity-col is-shadow">
    <h2>Shadow Branch · Boss, Soul Chessmaster &amp; Understudy's Masque</h2>
    <a href="/en/mechanics/shadowmem" class="mem-polarity-item">
      <img src="/icons/icon_shadowmem.webp" alt="" width="32" height="32" />
      <div>
        <strong>Mangmire</strong>
        <p>Shadow boss featuring an awakening ritual, blinking after four qualifying direct hits, Phase Two transition, and detached head barrages.</p>
      </div>
    </a>
    <a href="/en/mechanics/shadowmem-pet" class="mem-polarity-item">
      <img src="/icons/icon_shadowmem_pet.webp" alt="" width="32" height="32" />
      <div>
        <strong>Friendly Mangmire &amp; Soul Chessmaster</strong>
        <p>12-slot Pioneer Will work/combat orders, Shadow Level inheritance, and Soul Chessmaster.</p>
      </div>
    </a>
    <a href="/en/mechanics/symbionts#替身面具" class="mem-polarity-item">
      <img src="/icons/icon_shadowaligned.webp" alt="" width="32" height="32" />
      <div>
        <strong>Hostless Herald &amp; Understudy's Masque</strong>
        <p>Transform 18 vanilla masks so 17 eligible creature types can become Understudy creatures that follow you.</p>
      </div>
    </a>
  </div>
</section>

<nav class="mem-home-directory" aria-label="All chapters">
  <h2>All Chapters (16 Pages)</h2>
  <ul>
    <li><a href="/en/mechanics/quick-start">Quick Start</a><span>Early pacing, first detachment, and progression paths</span></li>
    <li><a href="/en/mechanics/whats-new">What's New</a><span>Rework change index, renames, and migrations</span></li>
    <li><a href="/en/mechanics/core">Character Mechanics</a><span>Soul system, death/revival, and three forms</span></li>
    <li><a href="/en/mechanics/equipment">Equipment</a><span>Collar slot, three collar tiers, and 8 Dreadsaw forms</span></li>
    <li><a href="/en/mechanics/items">Items &amp; Food</a><span>Structures, corpse interactions, items, and five dishes</span></li>
    <li><a href="/en/mechanics/statuses">Status Effects</a><span>Ink status bar, Glimmerflies, Downgrade, and base rules</span></li>
    <li><a href="/en/mechanics/skilltree">Skill Tree Simulator</a><span>Interactive 28-skill planner and 7 awakening conditions</span></li>
    <li><a href="/en/mechanics/enemies">Parasitism &amp; Enemies</a><span>Planar Parasitism factors and Lurking Terror</span></li>
    <li><a href="/en/mechanics/yue">Mangelune</a><span>Pure lunar boss phases, attacks, and drops</span></li>
    <li><a href="/en/mechanics/shadowmem">Mangmire</a><span>Shadow boss phases, whispers, and drops</span></li>
    <li><a href="/en/mechanics/followers">Followers Overview</a><span>Obtaining followers, grave slots, and shared commands</span></li>
    <li><a href="/en/mechanics/yue-pet">Friendly Mangelune &amp; Guidance Beacon</a><span>Radiant Will and Enlightened Crown airdrop tactics</span></li>
    <li><a href="/en/mechanics/shadowmem-pet">Friendly Mangmire &amp; Soul Chessmaster</a><span>Pioneer Will and Soul Chessmaster</span></li>
    <li><a href="/en/mechanics/symbionts">Symbiotic Brightshade &amp; Understudy's Masque</a><span>Symbiotic Brightshade, Depressed Brightshade, and Understudy creatures</span></li>
    <li><a href="/en/mechanics/interface">Interface, Keys &amp; Guide</a><span>13 local ESC settings, 6 keybinds, Second Person guidance, and save protection</span></li>
    <li><a href="/en/mechanics/settings">Server Settings</a><span>10 groups, 68 world options, difficulty presets, and demos</span></li>
  </ul>
</nav>

<footer class="mem-home-foot">
  <span class="mem-home-social">
    <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=3734900216" target="_blank" rel="noopener" aria-label="Steam Workshop" title="Steam Workshop"><img src="/steam.svg" alt="" /></a>
    <a href="https://space.bilibili.com/415674" target="_blank" rel="noopener" aria-label="Author's Bilibili page" title="Author's Bilibili page"><img src="/bilibili.svg" alt="" /></a>
  </span>
  <span class="mem-easter-egg">This is just a home page with nothing substantial on it. If you're reading this note, you're a big silly.</span>
</footer>

</div>
