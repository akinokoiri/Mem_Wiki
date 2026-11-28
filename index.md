---
layout: page
sidebar: false
pageClass: ink-archive mem-home-page
title: "芒伊木-重制：福音与假面 Wiki"
description: "《饥荒：联机版》芒伊木-重制：福音与假面模组资料库：形态与灵魂机制、独立的项圈槽与电锯 8 形态、专属 Boss 与各类随从、局内引导与开服配置。"
---

<script setup>
// The hero field opens the same local search as the nav button.
const openSearch = () => document.querySelector('#local-search button, .VPNavBarSearch button')?.click()
</script>

<div class="mem-home">

<section class="mem-home-hero" aria-labelledby="mem-home-title">
  <div class="mem-home-masthead">
    <h1 id="mem-home-title" class="mem-home-title">
      <span>芒伊木-重制</span><span class="mem-title-colon">：</span><span>福音与假面</span>
    </h1>
    <p class="mem-home-tagline">《饥荒：联机版》芒伊木模组资料库。兽化与灵魂出窍、独立的项圈槽与电锯八形态、两位专属 Boss 与多种随从，以及全部局内与开服配置。</p>
    <button type="button" class="mem-home-search" aria-label="搜索 Wiki" @click="openSearch">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.6-3.6"></path></svg>
      <span>搜索机制、物品、技能、随从战术或配置项</span>
      <kbd>Ctrl K</kbd>
    </button>
  </div>
  <img class="mem-home-portrait" src="/mem_card.webp" alt="芒伊木立绘" width="403" height="592" />
</section>

<nav class="mem-home-tasks" aria-label="按目标进入">
  <article class="mem-task-card is-start">
    <a href="/mechanics/quick-start" class="mem-task-heading">新玩家 · 极速上手</a>
    <p>第一次玩先看开局节奏、兽化与出窍、第二人引导与按键提示、基础加点。</p>
    <div class="mem-task-pills">
      <a href="/mechanics/quick-start">极速上手</a>
      <a href="/mechanics/interface#key-bindings">键位与引导</a>
      <a href="/mechanics/skilltree">技能树（28 技能 / 7 个觉醒条件）</a>
    </div>
  </article>

  <article class="mem-task-card is-reference">
    <a href="/mechanics/whats-new" class="mem-task-heading">老玩家 · 大更新导览</a>
    <p>一页速查本次重制的变动锚点、术语更名对照、移除项与老存档备份。</p>
    <div class="mem-task-pills">
      <a href="/mechanics/whats-new">变动索引</a>
      <a href="/mechanics/whats-new#renames">更名对照</a>
      <a href="/mechanics/interface#in-game-settings">局内 ESC 设置</a>
      <a href="/mechanics/symbionts">共生亮茄与替身面具</a>
    </div>
  </article>

  <article class="mem-task-card is-lookup">
    <a href="/mechanics/equipment" class="mem-task-heading">实战与配置速查</a>
    <p>局内直达核心装备、水墨状态栏、随从名额与开服难度预设。</p>
    <div class="mem-task-pills">
      <a href="/mechanics/equipment#def-封印项圈">封印项圈</a>
      <a href="/mechanics/equipment#def-电锯惊魂">电锯 8 形态</a>
      <a href="/mechanics/statuses#status-bar-guide">状态效果</a>
      <a href="/mechanics/followers#follower-lifecycle">随从名额</a>
      <a href="/mechanics/settings#难度预设">难度预设</a>
    </div>
  </article>
</nav>

<section class="mem-home-polarity" aria-label="月亮与暗影内容">
  <div class="mem-polarity-col is-lunar">
    <h2>月亮系 · Boss、信标与共生</h2>
    <a href="/mechanics/yue" class="mem-polarity-item">
      <img src="/icons/icon_mem_yue.webp" alt="" width="32" height="32" />
      <div>
        <strong>芒伊月</strong>
        <p>纯月亮 Boss 的月亮裂隙强化、虚影侵蚀区、怒气近战与 54 秒濒死倒计时。</p>
      </div>
    </a>
    <a href="/mechanics/yue-pet" class="mem-polarity-item">
      <img src="/icons/icon_mem_yue_pet.webp" alt="" width="32" height="32" />
      <div>
        <strong>友善芒伊月与引导信标</strong>
        <p>指令轮盘、限时近战，以及戴启迪之冠后的空投。</p>
      </div>
    </a>
    <a href="/mechanics/symbionts#共生亮茄" class="mem-polarity-item">
      <img src="/icons/icon_moonaligned.webp" alt="" width="32" height="32" />
      <div>
        <strong>共生亮茄与致郁亮茄</strong>
        <p>不占坟墓名额的植物守卫，照料农田并感染野生亮茄。</p>
      </div>
    </a>
  </div>

  <div class="mem-polarity-col is-shadow">
    <h2>暗影系 · Boss、魂魄棋手与替身面具</h2>
    <a href="/mechanics/shadowmem" class="mem-polarity-item">
      <img src="/icons/icon_shadowmem.webp" alt="" width="32" height="32" />
      <div>
        <strong>荒尹沐</strong>
        <p>暗影 Boss 的苏醒仪式、有效直击叠满四层闪现、转入二阶段与头身分离齐射。</p>
      </div>
    </a>
    <a href="/mechanics/shadowmem-pet" class="mem-polarity-item">
      <img src="/icons/icon_shadowmem_pet.webp" alt="" width="32" height="32" />
      <div>
        <strong>友善荒尹沐与魂魄棋手</strong>
        <p>先驱意志 12 指令劳作／战斗、暗影继承与魂魄棋手。</p>
      </div>
    </a>
    <a href="/mechanics/symbionts#替身面具" class="mem-polarity-item">
      <img src="/icons/icon_shadowaligned.webp" alt="" width="32" height="32" />
      <div>
        <strong>无主的先驱与替身面具</strong>
        <p>改造 18 种原版面具，让 17 种生物成为跟随你的替身生物。</p>
      </div>
    </a>
  </div>
</section>

<nav class="mem-home-directory" aria-label="全部章节">
  <h2>全部章节（16 页）</h2>
  <ul>
    <li><a href="/mechanics/quick-start">极速上手</a><span>开局节奏、首次出窍与进阶路线</span></li>
    <li><a href="/mechanics/whats-new">大更新导览</a><span>回流变动索引、更名对照与迁移项</span></li>
    <li><a href="/mechanics/core">角色机制</a><span>灵魂值、死亡复活与三重形态</span></li>
    <li><a href="/mechanics/equipment">核心装备</a><span>项圈槽、三级项圈与电锯 8 形态</span></li>
    <li><a href="/mechanics/items">物品与料理</a><span>建筑、尸体交互、道具与五道料理</span></li>
    <li><a href="/mechanics/statuses">状态效果</a><span>水墨状态栏、闪萤、降格与原版规则</span></li>
    <li><a href="/mechanics/skilltree">技能树模拟器</a><span>28 个技能试加点与 7 个觉醒条件</span></li>
    <li><a href="/mechanics/enemies">位面寄生与敌人</a><span>位面寄生概率因素与潜伏恐惧</span></li>
    <li><a href="/mechanics/yue">芒伊月</a><span>纯月亮 Boss 全阶段机制与掉落</span></li>
    <li><a href="/mechanics/shadowmem">荒尹沐</a><span>暗影 Boss 全阶段机制、呓语与掉落</span></li>
    <li><a href="/mechanics/followers">友善随从总览</a><span>获得方式、坟墓名额与通用指令</span></li>
    <li><a href="/mechanics/yue-pet">友善芒伊月与引导信标</a><span>光辉意志与启迪之冠空投战术</span></li>
    <li><a href="/mechanics/shadowmem-pet">友善荒尹沐与魂魄棋手</a><span>先驱意志与魂魄棋手</span></li>
    <li><a href="/mechanics/symbionts">共生亮茄与替身面具</a><span>共生亮茄、致郁亮茄与替身生物</span></li>
    <li><a href="/mechanics/interface">界面、按键与引导</a><span>局内 ESC 13 项设置、6 键位、第二人引导与存档保护</span></li>
    <li><a href="/mechanics/settings">开服配置</a><span>10 组 68 项世界配置、难度预设与演示</span></li>
  </ul>
</nav>

<footer class="mem-home-foot">
  <span class="mem-home-social">
    <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=3734900216" target="_blank" rel="noopener" aria-label="Steam 创意工坊" title="Steam 创意工坊"><img src="/steam.svg" alt="" /></a>
    <a href="https://space.bilibili.com/415674" target="_blank" rel="noopener" aria-label="作者的 Bilibili 主页" title="作者的 Bilibili 主页"><img src="/bilibili.svg" alt="" /></a>
  </span>
  <span class="mem-easter-egg">这是一个首页，并没有什么实质性内容。如果你看到了这个说明，说明你是大笨蛋。</span>
</footer>

</div>
