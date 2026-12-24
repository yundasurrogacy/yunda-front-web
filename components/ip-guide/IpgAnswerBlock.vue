<script setup lang="ts">
/**
 * 准父母指南页共用的“直接答案”版块（2026-12-23，按 GEO 提示词结果新增）。
 * 左边眉标和问句标题，右边先给结论；下面依次是表格、要点、说明和来源，都可以不传。
 * 版式沿用 /surrogacy-protection-california 的产前命令表格；手机上每行变成一张卡片，用表头当小标签。
 * 文案都由页面传入，组件里不写死文字。
 */
interface AnswerSource {
  label: string
  href: string
}

withDefaults(defineProps<{
  id?: string
  tone?: 'paper' | 'cream' | 'sand' | 'sage' | 'sky'
  eyebrow?: string
  title: string
  /** 直接答案：第一句就是结论 */
  answer: string
  /** 答案之后的补充段落 */
  details?: string[]
  /** 表头；第一列是每行的标题 */
  columns?: string[]
  /** 每行第一格是行标题，其余与表头一一对应 */
  rows?: string[][]
  /** 三列表格里第二列文字最多时设为 true，把宽度让给第二列 */
  wideMiddle?: boolean
  notes?: string[]
  footnote?: string
  link?: { label: string, to: string }
  sourcesLabel?: string
  sources?: AnswerSource[]
}>(), { tone: 'sand' })
</script>

<template>
  <section :id="id" class="ipg-band ipg-answer" :class="`ipg-band--${tone}`">
    <div class="ipg-wrap">
      <div class="ipg-head ipg-answer__head">
        <div>
          <slot name="eyebrow">
            <p v-if="eyebrow" class="ipg-eyebrow">
              {{ eyebrow }}
            </p>
          </slot>
          <h2 class="ipg-h2 ipg-answer__title">
            {{ title }}
          </h2>
        </div>
        <div class="ipg-answer__text">
          <p class="ipg-lead">
            {{ answer }}
          </p>
          <p v-for="item in details" :key="item" class="ipg-body ipg-answer__detail">
            {{ item }}
          </p>
        </div>
      </div>

      <div v-if="rows?.length" class="ipg-panel ipg-answer__panel">
        <table class="ipg-answer__table" :class="{ 'ipg-answer__table--wide-middle': wideMiddle }">
          <thead v-if="columns?.length">
            <tr>
              <th v-for="column in columns" :key="column" scope="col">
                {{ column }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row[0]">
              <th scope="row">
                {{ row[0] }}
              </th>
              <td v-for="(cell, index) in row.slice(1)" :key="index" :data-label="columns?.[index + 1]">
                {{ cell }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul v-if="notes?.length" class="ipg-list ipg-answer__notes">
        <li v-for="note in notes" :key="note" class="ipg-body">
          {{ note }}
        </li>
      </ul>

      <p v-if="link" class="ipg-answer__more">
        <NuxtLink :to="link.to" class="ipg-link">
          {{ link.label }}
        </NuxtLink>
      </p>

      <div v-if="footnote || sources?.length" class="ipg-answer__foot">
        <p v-if="footnote" class="ipg-small">
          {{ footnote }}
        </p>
        <div v-if="sources?.length" class="ipg-small ipg-answer__sources">
          <p>
            {{ sourcesLabel }}
          </p>
          <ul class="ipg-answer__source-list">
            <li v-for="source in sources" :key="source.href">
              <a :href="source.href" target="_blank" rel="noopener noreferrer" class="ipg-inline-link">
                {{ source.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ipg-answer__head {
  align-items: start;
}

.ipg-answer__title {
  margin-top: 16px;
  text-wrap: balance;
}

/* 中文标题只在标点处换行；手机一行放不下整个分句时恢复普通换行 */
@media (min-width: 640px) {
  :lang(zh) .ipg-answer__title {
    word-break: keep-all;
    overflow-wrap: anywhere;
  }
}

.ipg-answer__text {
  max-width: 68ch;
  text-wrap: pretty;
}

:lang(zh) .ipg-answer__text {
  max-width: 38em;
}

.ipg-answer__detail {
  margin-top: 16px;
}

.ipg-answer__panel {
  padding: 6px 28px 10px;
}

.ipg-answer__table {
  width: 100%;
  border-collapse: collapse;
}

.ipg-answer__table thead th {
  padding: 18px 24px 14px 0;
  border-bottom: 1px solid var(--ipg-line-strong);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  line-height: 1.4;
  text-align: left;
  text-transform: uppercase;
  color: var(--ipg-accent);
}

:lang(zh) .ipg-answer__table thead th {
  letter-spacing: 0.08em;
}

.ipg-answer__table tbody th,
.ipg-answer__table tbody td {
  padding: 20px 24px 20px 0;
  text-align: left;
  vertical-align: top;
}

.ipg-answer__table tbody tr + tr > * {
  border-top: 1px solid var(--ipg-line);
}

.ipg-answer__table tbody th {
  width: 24%;
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--ipg-bark);
}

:lang(zh) .ipg-answer__table tbody th {
  font-size: 18px;
  line-height: 1.55;
}

.ipg-answer__table tbody td {
  font-size: 15.5px;
  line-height: 1.75;
  color: rgba(60, 36, 21, 0.86);
}

/* 中间一栏留够宽度，避免中文断出只剩一个字的行；手机上每格占满整行，所以只在宽屏设置 */
@media (min-width: 768px) {
  .ipg-answer__table tbody td:not(:last-child) {
    width: 28%;
  }

  .ipg-answer__table--wide-middle tbody td:not(:last-child) {
    width: 48%;
  }
}

.ipg-answer__table tbody td:last-child,
.ipg-answer__table thead th:last-child {
  padding-right: 0;
}

.ipg-answer__notes {
  max-width: 82ch;
  margin-top: 36px;
}

:lang(zh) .ipg-answer__notes {
  max-width: 48em;
}

.ipg-answer__more {
  margin-top: 28px;
}

.ipg-answer__foot {
  display: grid;
  gap: 10px;
  max-width: 82ch;
  margin-top: 28px;
}

.ipg-answer__sources,
.ipg-answer__source-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 18px;
}

@media (max-width: 767px) {
  .ipg-answer__panel {
    padding: 4px 20px;
  }

  /* 表头只在视觉上收起，读屏仍能读到；每格前面用 data-label 显示对应的表头 */
  .ipg-answer__table thead {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .ipg-answer__table,
  .ipg-answer__table tbody,
  .ipg-answer__table tr,
  .ipg-answer__table tbody th,
  .ipg-answer__table tbody td {
    display: block;
    width: auto;
  }

  .ipg-answer__table tbody tr {
    padding: 18px 0;
  }

  .ipg-answer__table tbody tr + tr {
    border-top: 1px solid var(--ipg-line);
  }

  .ipg-answer__table tbody tr + tr > * {
    border-top: 0;
  }

  .ipg-answer__table tbody th,
  .ipg-answer__table tbody td {
    padding: 0;
  }

  .ipg-answer__table tbody td {
    margin-top: 10px;
  }

  .ipg-answer__table tbody td::before {
    content: attr(data-label);
    display: block;
    font-size: 12px;
    font-weight: 700;
    line-height: 1.6;
    color: var(--ipg-accent);
  }
}
</style>
