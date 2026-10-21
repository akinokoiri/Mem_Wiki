---
layout: page
sidebar: false
pageClass: ink-archive mem-home-page
title: 芒伊木 Wiki
description: "《饥荒：联机版》芒伊木模组资料库：形态与灵魂机制、物品与料理、专属 Boss 与随从、全部模组设置。"
---

<script setup>
// The hero field opens the same local search as the nav button.
const openSearch = () => document.querySelector('#local-search button, .VPNavBarSearch button')?.click()
</script>

<div class="mem-home">

<section class="mem-home-hero" aria-labelledby="mem-home-title">
  <div class="mem-home-masthead">
    <h1 id="mem-home-title" class="mem-home-title">芒伊木 Wiki</h1>
    <p class="mem-home-tagline">《饥荒：联机版》芒伊木模组资料库。兽化与灵魂出窍、死后作祟复活、两只专属 Boss 和它们的随从形态，以及每一项可调设置。</p>
    <button type="button" class="mem-home-search" aria-label="搜索 Wiki" @click="openSearch">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.6-3.6"></path></svg>
      <span>搜索机制、物品、技能、Boss 招式</span>
      <kbd>Ctrl K</kbd>
    </button>
    <p class="mem-home-start">第一次玩？先读 <a href="/mechanics/quick-start">极速上手</a>，再到 <a href="/mechanics/skilltree">技能树模拟器</a> 试着加点。</p>
  </div>
  <img class="mem-home-portrait" src="/mem_card.webp" alt="芒伊木立绘" width="403" height="592" />
</section>

<nav class="mem-home-index" aria-label="目录">
  <section>
    <h2>入门</h2>
    <ul>
      <li><a href="/mechanics/quick-start">极速上手</a><span>开局习惯、形态切换与第一次出窍</span></li>
      <li><a href="/mechanics/skilltree">技能树模拟器</a><span>28 个技能、7 个路径锁，可直接试加点</span></li>
    </ul>
  </section>
  <section>
    <h2>角色与物品</h2>
    <ul>
      <li><a href="/mechanics/core">角色机制</a><span>灵魂值、死亡复活与三种形态</span></li>
      <li><a href="/mechanics/items">物品与料理</a><span>凶宅、尸体、封印项圈与专属料理</span></li>
      <li><a href="/mechanics/statuses">状态效果</a><span>灼烧、刻印、震荡与相关原版规则</span></li>
    </ul>
  </section>
  <section>
    <h2>生物</h2>
    <ul>
      <li><a href="/mechanics/enemies">敌人与随从</a><span>位面寄生与潜伏恐惧</span></li>
      <li><a href="/mechanics/yue">芒伊月</a><span>月亮位面 Boss：虚影封路，激光终结</span></li>
      <li><a href="/mechanics/shadowmem">荒尹沐</a><span>暗影位面 Boss：影子协同，头身分离</span></li>
      <li><a href="/mechanics/followers">友善随从</a><span>信物指令、工作模式与技能继承</span></li>
    </ul>
  </section>
  <section>
    <h2>设置与常查</h2>
    <ul>
      <li><a href="/mechanics/settings">模组设置</a><span>难度预设与全部可调选项</span></li>
      <li class="mem-home-lookups"><a href="/mechanics/items#封印项圈">封印项圈升级</a><a href="/mechanics/items#料理配方">料理配方</a><a href="/mechanics/core#死亡复活惩罚">死亡复活惩罚</a><a href="/mechanics/yue#不死暗影">芒伊月的濒死与击杀</a><a href="/mechanics/settings#难度预设">难度预设对比</a></li>
    </ul>
  </section>
</nav>

<footer class="mem-home-foot">
  <span class="mem-home-social">
    <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=3734900216" target="_blank" rel="noopener" aria-label="Steam 创意工坊" title="Steam 创意工坊"><img src="/steam.svg" alt="" /></a>
    <a href="https://space.bilibili.com/415674" target="_blank" rel="noopener" aria-label="作者的 Bilibili 主页" title="作者的 Bilibili 主页"><img src="/bilibili.svg" alt="" /></a>
  </span>
  <span class="mem-easter-egg">这是一个首页，并没有什么实质性内容。如果你看到了这个说明，说明你是大笨蛋。</span>
</footer>

</div>
