---
layout: page
sidebar: false
pageClass: ink-archive mem-home-page
title: Mangem Wiki
description: "The Mangem mod reference for Don't Starve Together: forms and Soul mechanics, items and cooking, exclusive bosses and followers, and every mod setting."
---

<script setup>
// The hero field opens the same local search as the nav button.
const openSearch = () => document.querySelector('#local-search button, .VPNavBarSearch button')?.click()
</script>

<div class="mem-home">

<section class="mem-home-hero" aria-labelledby="mem-home-title">
  <div class="mem-home-masthead">
    <h1 id="mem-home-title" class="mem-home-title">Mangem Wiki</h1>
    <p class="mem-home-tagline">The Mangem mod reference for Don't Starve Together. Beast Form and Out of Body Experience, haunting your own corpse back to life, two exclusive bosses and their follower forms, and every adjustable setting.</p>
    <button type="button" class="mem-home-search" aria-label="Search the Wiki" @click="openSearch">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.6-3.6"></path></svg>
      <span>Search mechanics, items, skills and boss moves</span>
      <kbd>Ctrl K</kbd>
    </button>
    <p class="mem-home-start">New to Mangem? Read the <a href="/en/mechanics/quick-start">Quick Start</a>, then try a build in the <a href="/en/mechanics/skilltree">skill tree simulator</a>.</p>
  </div>
  <img class="mem-home-portrait" src="/mem_card.webp" alt="Mangem portrait" width="403" height="592" />
</section>

<nav class="mem-home-index" aria-label="Contents">
  <section>
    <h2>Start here</h2>
    <ul>
      <li><a href="/en/mechanics/quick-start">Quick Start</a><span>Opening habits, switching forms, your first Out of Body Experience</span></li>
      <li><a href="/en/mechanics/skilltree">Skill Tree Simulator</a><span>28 skills and 7 path locks; try a build right away</span></li>
    </ul>
  </section>
  <section>
    <h2>Character and items</h2>
    <ul>
      <li><a href="/en/mechanics/core">Character Mechanics</a><span>Soul, death and revival, and the three forms</span></li>
      <li><a href="/en/mechanics/items">Items and Cooking</a><span>Fox's Murder House, corpses, the Seal Collar, and exclusive dishes</span></li>
      <li><a href="/en/mechanics/statuses">Status Effects</a><span>Burns, marks, shocks, and the related base-game rules</span></li>
    </ul>
  </section>
  <section>
    <h2>Creatures</h2>
    <ul>
      <li><a href="/en/mechanics/enemies">Enemies and Followers</a><span>Planar Parasitism and Lurking Terror</span></li>
      <li><a href="/en/mechanics/yue">Mangelune</a><span>Lunar boss: Gestalt Fields and a laser finish</span></li>
      <li><a href="/en/mechanics/shadowmem">Mangmire</a><span>Shadow boss: shadow coordination, head-body split</span></li>
      <li><a href="/en/mechanics/followers">Friendly Followers</a><span>Token commands, work modes, and inherited skills</span></li>
    </ul>
  </section>
  <section>
    <h2>Settings and lookups</h2>
    <ul>
      <li><a href="/en/mechanics/settings">Mod Settings</a><span>Difficulty presets and every adjustable option</span></li>
      <li class="mem-home-lookups"><a href="/en/mechanics/items#封印项圈">Seal Collar upgrades</a><a href="/en/mechanics/items#料理配方">Recipes</a><a href="/en/mechanics/core#死亡复活惩罚">Death and resurrection penalties</a><a href="/en/mechanics/yue#不死暗影">Finishing Mangelune</a><a href="/en/mechanics/settings#难度预设">Comparing difficulty presets</a></li>
    </ul>
  </section>
</nav>

<footer class="mem-home-foot">
  <span class="mem-home-social">
    <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=3734900216" target="_blank" rel="noopener" aria-label="Steam Workshop" title="Steam Workshop"><img src="/steam.svg" alt="" /></a>
    <a href="https://space.bilibili.com/415674" target="_blank" rel="noopener" aria-label="The author's Bilibili page" title="The author's Bilibili page"><img src="/bilibili.svg" alt="" /></a>
  </span>
  <span class="mem-easter-egg">This is a homepage, with no real content. If you found this message, you're a big silly.</span>
</footer>

</div>
