<script setup>
const props = defineProps({
    identity: {},
    size: {
        default: 18
    }
});
const { identity, size } = props;
</script>

<template>
  <svg class="vx-identity-icon" :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <template v-if="identity === 1">
      <path d="M9 7.5 C9 4.5 15 4.5 15 7.5"></path><rect x="5" y="7.5" width="14" height="12.5" rx="3"></rect><path d="M5 12.5 h14"></path><rect x="8.5" y="14.5" width="7" height="5.5" rx="1.5"></rect><path d="M12 14.5 v2"></path>
    </template>
    <template v-else-if="identity === 2">
      <rect x="4.5" y="4.5" width="15" height="4.4" rx="1"></rect><rect x="6" y="8.9" width="14" height="4.4" rx="1"></rect><rect x="4" y="13.3" width="15.5" height="4.4" rx="1"></rect><path d="M16 4.5 v4.4"></path><path d="M9.5 8.9 v4.4"></path><path d="M14.5 13.3 v4.4"></path><path d="M7 20.8 h10"></path>
    </template>
    <template v-else-if="identity === 3">
      <path d="M12 4.5 L21.5 9 L12 13.5 L2.5 9 Z" />
      <path d="M7 11.5 v3.8 c0 2 10 2 10 0 v-3.8" />
      <path d="M21.5 9 v4.5" />
      <circle cx="21.5" cy="14.6" r="0.9" />
    </template>
    <template v-else>
      <path d="M9.5 8.5 V7 c0-1.2 5-1.2 5 0 v1.5" />
      <rect x="4" y="8.5" width="16" height="11" rx="2" />
      <path d="M4 13.5 h16" />
      <path d="M10.8 13.5 h2.4 v2 h-2.4 z" />
    </template>
  </svg>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/useVoiceIdentity-BZfDTwx5.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.vx-pen-writing {
  animation: vx-pen-writing-b7bc9f6b .45s ease-in-out infinite alternate;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes vx-pen-writing-b7bc9f6b {
  0% {
    transform: translate(-2px) rotate(-8deg);
  }
  to {
    transform: translate(2px) rotate(6deg);
  }
}
.bind-tip {
  font-size: 13px;
  line-height: 1.7;
  color: var(--vx-ink-faint);
  margin: 0 0 16px;
}
.bind-tip b {
  color: var(--vx-red);
}
.bind-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.bind-option {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  font-family: var(--vx-kaiti);
  font-size: 19px;
  font-weight: 700;
  color: var(--vx-ink);
  padding: 14px 8px 12px;
  background: var(--vx-paper-dim);
  border: 1.5px dashed var(--vx-line-dash);
  cursor: pointer;
  transition: all .3s ease;
}
.bind-option:disabled {
  cursor: default;
}
.bind-option-icon {
  margin-right: 0;
}
.bind-option--active {
  border: 1.5px solid var(--vx-red);
  color: var(--vx-red);
  background: var(--vx-paper);
  transform: rotate(-2deg) scale(1.04);
  box-shadow: 2px 2px #786e5a4d;
}
.bind-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}
.bind-mask--stamping {
  background: #0c0906eb;
  transition: background .4s ease;
}
.bind-modal--stamping {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
  transition: all .4s ease;
}
.bind-modal--stamping .bind-dimmable,
.bind-option--dim {
  opacity: .06;
  transition: opacity .4s ease;
}
.bind-option--spot {
  background: var(--vx-paper);
  transform: rotate(0) scale(1.12);
  box-shadow: 0 0 0 3px #fdfbf440, 0 10px 34px #00000080;
  z-index: 2;
}
.bind-stamp {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 76px;
  height: 76px;
  border: 3px solid var(--vx-red);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--vx-serif);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 3px;
  color: var(--vx-red);
  background: #fdfbf499;
  transform: rotate(-14deg);
  animation: bind-stamp-in-204de06a .55s cubic-bezier(.2, 1.4, .4, 1) .35s both;
  pointer-events: none;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes bind-stamp-in-204de06a {
  0% {
    transform: rotate(-30deg) scale(2.6);
    opacity: 0;
  }
  55% {
    transform: rotate(-12deg) scale(.92);
    opacity: 1;
  }
  75% {
    transform: rotate(-15deg) scale(1.05);
  }
  to {
    transform: rotate(-14deg) scale(1);
  }
}
.bind-confirm-mask {
  position: fixed;
  inset: 0;
  background: #1a161180;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1010;
  padding: 20px;
}
.bind-confirm {
  max-width: 320px;
}
.bind-confirm-text {
  font-size: 15px;
  line-height: 1.9;
  color: var(--vx-ink);
  margin: 0;
  text-align: center;
}
.bind-confirm-text b {
  font-size: 20px;
  color: var(--vx-red);
}
.bind-confirm-sub {
  font-size: 12px;
  color: var(--vx-ink-faint);
}
.bind-confirm .bind-actions {
  justify-content: center;
}
</style>
