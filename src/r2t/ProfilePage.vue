import { Teleport, withDirectives, buildFormData, directiveUm, ref, useToast, watch } from "@/shared/runtime";
<script setup>
import { ref } from "vue";








const props = defineProps({
    show: {
        type: Boolean
    },
    currentAvatar: {}
});
const { currentAvatar, show } = props;

const val4 = defineEmits([
    "close",
    "uploaded"
]);

const canvasRef = ref(null);
const fileInput = ref(null);

const ProfilePageConst0 = 200;
const ProfilePageConst1 = 300;
const useToast1 = useToast();
const refVal = ref(null);
const refVal2 = ref(null);
const refVal3 = ref(null);
const refVal4 = ref(null);
const refVal5 = ref(false);
const refVal6 = ref(null);
const refVal7 = ref(1);
const refVal8 = ref(0.1);
const refVal9 = ref(3);
const refVal10 = ref(0);
const refVal11 = ref(0);
const refVal12 = ref(false);
const refVal13 = ref(0);
const refVal14 = ref(0);
const refVal15 = ref(0);
const refVal16 = ref(0);
const val5 = applyDirectives(()=>!!refVal4.value);
function zz1() {
    refVal.value?.click();
}
function zz4() {
    const refVal2Value = refVal2.value;
    const refVal6Value = refVal6.value;
    if (!refVal2Value || !refVal6Value) {
        return;
    }
    const context = refVal2Value.getContext("2d");
    if (!context) {
        return;
    }
    context.fillStyle = "#1a1a1a";
    context.fillRect(0, 0, ProfilePageConst1, ProfilePageConst1);
    const val8 = refVal6Value.width * refVal7.value;
    const val9 = refVal6Value.height * refVal7.value;
    const val10 = (ProfilePageConst1 - val8) / 2 + refVal10.value;
    const val11 = (ProfilePageConst1 - val9) / 2 + refVal11.value;
    context.drawImage(refVal6Value, val10, val11, val8, val9);
    context.fillStyle = "rgba(0, 0, 0, 0.6)";
    const val12 = (ProfilePageConst1 - ProfilePageConst0) / 2;
    const val13 = (ProfilePageConst1 - ProfilePageConst0) / 2;
    context.fillRect(0, 0, ProfilePageConst1, val13);
    context.fillRect(0, val13 + ProfilePageConst0, ProfilePageConst1, val13);
    context.fillRect(0, val13, val12, ProfilePageConst0);
    context.fillRect(val12 + ProfilePageConst0, val13, val12, ProfilePageConst0);
    context.strokeStyle = "white";
    context.lineWidth = 2;
    context.strokeRect(val12, val13, ProfilePageConst0, ProfilePageConst0);
    context.beginPath();
    context.arc(ProfilePageConst1 / 2, ProfilePageConst1 / 2, ProfilePageConst0 / 2, 0, Math.PI * 2);
    context.strokeStyle = "rgba(255, 255, 255, 0.5)";
    context.lineWidth = 1;
    context.stroke();
}
function onPointerdown(val1) {
    refVal12.value = true;
    refVal13.value = val1.clientX;
    refVal14.value = val1.clientY;
    refVal15.value = refVal10.value;
    refVal16.value = refVal11.value;
    val1.target.setPointerCapture(val1.pointerId);
}
function onPointermove(val1) {
    if (!refVal12.value) {
        return;
    }
    const val6 = val1.clientX - refVal13.value;
    const val7 = val1.clientY - refVal14.value;
    refVal10.value = refVal15.value + val6;
    refVal11.value = refVal16.value + val7;
    zz4();
}
function zz7() {
    refVal12.value = false;
}
function onWheel(val1) {
    val1.preventDefault();
    const val6 = val1.deltaY > 0 ? -0.1 : 0.1;
    const val7 = Math.min(refVal9.value, Math.max(refVal8.value, refVal7.value + val6));
    refVal7.value = val7;
    zz4();
}
function onInput({ target }) {
    refVal7.value = parseFloat(target.value);
    zz4();
}
function zz10() {
    return new Promise((resolve, reject)=>{
        const refVal6Value = refVal6.value;
        if (!refVal6Value) {
            reject(new Error("No image"));
            return;
        }
        const element = document.createElement("canvas");
        element.width = ProfilePageConst0;
        element.height = ProfilePageConst0;
        const context = element.getContext("2d");
        if (!context) {
            reject(new Error("Cannot get canvas context"));
            return;
        }
        const val10 = refVal6Value.width * refVal7.value;
        const val11 = refVal6Value.height * refVal7.value;
        const val12 = (ProfilePageConst1 - val10) / 2 + refVal10.value;
        const val13 = (ProfilePageConst1 - val11) / 2 + refVal11.value;
        const me = (ProfilePageConst1 - ProfilePageConst0) / 2;
        const val14 = (ProfilePageConst1 - ProfilePageConst0) / 2;
        const val15 = (me - val12) / refVal7.value;
        const val16 = (val14 - val13) / refVal7.value;
        const val17 = ProfilePageConst0 / refVal7.value;
        const val18 = ProfilePageConst0 / refVal7.value;
        context.drawImage(refVal6Value, val15, val16, val17, val18, 0, 0, ProfilePageConst0, ProfilePageConst0);
        element.toBlob((val19)=>{
            if (val19) {
                resolve(val19);
            } else {
                reject(new Error("Failed to create blob"));
            }
        }, "image/jpeg", 0.9);
    });
}
function zz12() {
    refVal3.value = null;
    refVal4.value = null;
    refVal6.value = null;
    refVal7.value = 1;
    refVal10.value = 0;
    refVal11.value = 0;
    val4("close");
}
function zz13() {
    refVal3.value = null;
    refVal4.value = null;
    refVal6.value = null;
    zz1();
}
watch(()=>show, (val1)=>{
    if (!val1) {
        refVal3.value = null;
        refVal4.value = null;
        refVal6.value = null;
    }
});
directiveUm(()=>{
    if (refVal4.value) {
        URL.revokeObjectURL(refVal4.value);
    }
});
function zz3(val1) {
    const filereader = new FileReader();
    filereader.onload = (val6)=>{
        const val7 = val6.target?.result;
        refVal4.value = val7;
        const image = new Image();
        image.onload = ()=>{
            refVal6.value = image;
            const val8 = ProfilePageConst0 / image.width;
            const val9 = ProfilePageConst0 / image.height;
            refVal7.value = Math.max(val8, val9);
            refVal8.value = Math.max(val8, val9) * 0.5;
            refVal9.value = Math.max(val8, val9) * 4;
            refVal10.value = 0;
            refVal11.value = 0;
            zz4();
        };
        image.src = val7;
    };
    filereader.readAsDataURL(val1);
}
async function zz11() {
    if (!refVal5.value) {
        refVal5.value = true;
        try {
            const val1 = await zz10();
            const file = new File([
                val1
            ], "avatar.jpg", {
                type: "image/jpeg"
            });
            const formData = await buildFormData(file);
            if (formData.data.code === 200) {
                useToast1.success("头像上传成功");
                val4("uploaded", formData.data.data.fileUrl);
                zz12();
            } else {
                useToast1.error(formData.data.message || "上传失败");
            }
        } catch  {
            useToast1.error("上传失败，请稍后重试");
        } finally{
            refVal5.value = false;
        }
    }
}
function onChange(val1) {
    const val6 = val1.target.files?.[0];
    if (!val6) {
        return;
    }
    if (![
        "image/jpeg",
        "image/png",
        "image/gif",
        "image/webp",
        "image/bmp"
    ].includes(val6.type)) {
        useToast1.error("请选择有效的图片文件（JPEG, PNG, GIF, WebP, BMP）");
        return;
    }
    if (val6.size > 10 * 1024 * 1024) {
        useToast1.error("图片大小不能超过 10MB");
        return;
    }
    refVal3.value = val6;
    zz3(val6);
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="show" class="modal-overlay" @click="zz12">
          <Transition name="modal-scale">
            <template v-slot:default>
              <div v-if="show" class="modal-content" @click.stop>
                <div class="modal-header">
                  <h3 class="modal-title">{{ val5 ? "裁剪头像" : "更换头像" }}</h3>
                  <button class="close-btn" @click="zz12">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
                <div class="modal-body">
                  <template v-if="val5">
                    <div class="cropper-container">
                      <canvas ref="canvasRef" :width="ProfilePageConst1" :height="ProfilePageConst1" class="cropper-canvas" @pointerdown="onPointerdown" @pointermove="onPointermove" @pointerup="zz7" @pointerleave="zz7" @wheel="onWheel" />
                    </div>
                    <div class="scale-control">
                      <svg class="scale-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        <line x1="8" y1="11" x2="14" y2="11" />
                      </svg>
                      <input type="range" :min="refVal8" :max="refVal9" :step="0.01" :value="refVal7" class="scale-slider" @input="onInput" />
                      <svg class="scale-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        <line x1="11" y1="8" x2="11" y2="14" />
                        <line x1="8" y1="11" x2="14" y2="11" />
                      </svg>
                    </div>
                    <p class="cropper-hint">拖动图片调整位置，滑动滑块或滚轮缩放</p>
                  </template>
                  <div v-else class="upload-area" @click="zz1">
                    <div v-if="currentAvatar" class="current-avatar">
                      <img :src="currentAvatar" alt="当前头像" />
                    </div>
                    <div v-else class="avatar-placeholder">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </div>
                    <p class="upload-text">点击选择图片</p>
                    <p class="upload-hint">支持 JPEG、PNG、GIF、WebP，最大 10MB</p>
                  </div>
                </div>
                <div class="modal-footer">
                  <template v-if="val5">
                    <button class="btn btn-secondary" @click="zz13"> 重新选择 </button>
                    <button class="btn btn-primary" :disabled="refVal5" @click="zz11">{{ refVal5 ? "上传中..." : "确认上传" }}</button>
                  </template>
                  <button v-else class="btn btn-secondary" @click="zz12"> 取消 </button>
                </div>
                <input ref="fileInput" type="file" accept="image/jpeg,image/png,image/gif,image/webp,image/bmp" class="hidden-input" @change="onChange" />
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
  </Teleport>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/ProfilePage-Q6VhgJee.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: #0009;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: var(--spacing-md);
}
.modal-content {
  background: var(--color-card);
  border-radius: var(--radius-xl);
  width: 100%;
  max-width: 360px;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-xl);
}
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
}
.modal-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
}
.close-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.close-btn:hover {
  background: var(--color-border);
  color: var(--color-text);
}
.close-btn svg {
  width: 18px;
  height: 18px;
}
.modal-body {
  padding: var(--spacing-lg);
  overflow-y: auto;
}
.modal-footer {
  display: flex;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  border-top: 1px solid var(--color-border);
}
.modal-footer .btn {
  flex: 1;
}
.upload-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--spacing-xl);
  border: 2px dashed var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.upload-area:hover {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
}
.current-avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  margin-bottom: var(--spacing-md);
  border: 3px solid var(--color-border);
}
.current-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.avatar-placeholder {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--spacing-md);
}
.avatar-placeholder svg {
  width: 48px;
  height: 48px;
  color: var(--color-text-placeholder);
}
.upload-text {
  font-size: var(--text-base);
  font-weight: var(--font-medium);
  color: var(--color-text);
  margin-bottom: var(--spacing-xs);
}
.upload-hint {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.cropper-container {
  display: flex;
  justify-content: center;
  margin-bottom: var(--spacing-md);
}
.cropper-canvas {
  border-radius: var(--radius-md);
  cursor: grab;
  touch-action: none;
  max-width: 100%;
  height: auto;
}
.cropper-canvas:active {
  cursor: grabbing;
}
.scale-control {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: 0 var(--spacing-sm);
}
.scale-icon {
  width: 20px;
  height: 20px;
  color: var(--color-text-secondary);
  flex-shrink: 0;
}
.scale-slider {
  flex: 1;
  height: 4px;
  -webkit-appearance: none;
  appearance: none;
  background: var(--color-border);
  border-radius: var(--radius-full);
  outline: none;
}
.scale-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 16px;
  height: 16px;
  background: var(--color-primary);
  border-radius: 50%;
  cursor: pointer;
  transition: transform var(--transition-fast);
}
.scale-slider::-webkit-slider-thumb:hover {
  transform: scale(1.2);
}
.scale-slider::-moz-range-thumb {
  width: 16px;
  height: 16px;
  background: var(--color-primary);
  border: none;
  border-radius: 50%;
  cursor: pointer;
}
.cropper-hint {
  text-align: center;
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  margin-top: var(--spacing-sm);
}
.btn {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  border: none;
}
.btn-primary {
  background: var(--color-primary);
  color: #fff;
}
.btn-primary:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.btn-primary:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.btn-secondary {
  background: var(--color-border);
  color: var(--color-text);
}
.btn-secondary:hover {
  background: var(--color-text-placeholder);
}
.hidden-input {
  display: none;
}
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity var(--transition-normal);
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
.modal-scale-enter-active,
.modal-scale-leave-active {
  transition: all var(--transition-normal);
}
.modal-scale-enter-from,
.modal-scale-leave-to {
  opacity: 0;
  transform: scale(.9);
}
.profile-page {
  min-height: 100vh;
  min-height: 100dvh;
  background: var(--color-bg);
  color: var(--color-text);
  display: flex;
  flex-direction: column;
}
.page-content {
  flex: 1;
  padding: var(--spacing-md) 10px;
}
.content-container {
  max-width: 800px;
  margin: 0 auto;
}
.breadcrumb-wrapper {
  display: none;
  margin-bottom: var(--spacing-lg);
}
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-2xl);
  color: var(--color-text-secondary);
}
.loading-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin-dcc3a731 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-dcc3a731 {
  to {
    transform: rotate(360deg);
  }
}
.section {
  margin-bottom: var(--spacing-lg);
}
.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-sm);
  padding: 0 var(--spacing-xs);
}
.section-title {
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: .5px;
}
.action-btn {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-primary);
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.action-btn:hover {
  background: var(--color-primary-bg);
}
.action-btn svg {
  width: 16px;
  height: 16px;
}
.card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.user-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background:
    linear-gradient(
      135deg,
      var(--color-primary) 0%,
      var(--color-primary-dark) 100%);
  color: #fff;
}
.user-avatar-wrapper {
  position: relative;
  cursor: pointer;
  flex-shrink: 0;
}
.user-avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid rgba(255, 255, 255, .3);
  background: #fff3;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  transition: all var(--transition-fast);
}
.user-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.user-avatar.default {
  background: #ffffff26;
}
.user-avatar.upload-hint-avatar svg {
  width: 28px;
  height: 28px;
  color: #fffc;
}
.avatar-edit-overlay {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: #00000080;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity var(--transition-fast);
}
.avatar-edit-overlay svg {
  width: 24px;
  height: 24px;
  color: #fff;
}
.user-avatar-wrapper:hover .avatar-edit-overlay {
  opacity: 1;
}
.user-avatar-wrapper:hover .user-avatar {
  border-color: #fff9;
}
.user-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.user-nickname {
  font-size: var(--text-base);
  font-weight: var(--font-bold);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.user-username {
  font-size: var(--text-xs);
  opacity: .85;
}
.info-list {
  padding: 0;
}
.info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-sm) var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
}
.info-row:last-child {
  border-bottom: none;
}
.info-label {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  flex-shrink: 0;
}
.info-value {
  font-size: var(--text-sm);
  color: var(--color-text);
  text-align: right;
}
.info-value.signature {
  font-style: italic;
  color: var(--color-text-secondary);
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.edit-form {
  padding: var(--spacing-md);
  overflow: hidden;
}
.form-group {
  margin-bottom: var(--spacing-md);
}
.form-group:last-of-type {
  margin-bottom: var(--spacing-lg);
}
.form-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-xs);
}
.form-input,
.form-textarea {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg);
  color: var(--color-text);
  outline: none;
  transition: all var(--transition-fast);
}
.form-input[type=date] {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
}
.form-input:focus,
.form-textarea:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-bg);
}
.form-textarea {
  resize: none;
  line-height: var(--leading-relaxed);
}
.gender-options {
  display: flex;
  gap: var(--spacing-sm);
}
.gender-btn {
  flex: 1;
  padding: var(--spacing-sm);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.gender-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
.gender-btn.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: #fff;
}
.form-actions {
  display: flex;
  gap: var(--spacing-sm);
}
.btn {
  flex: 1;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.btn-outline {
  background: transparent;
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
}
.btn-outline:hover:not(:disabled) {
  border-color: var(--color-text-secondary);
}
.btn-primary {
  background: var(--color-primary);
  border: none;
  color: #fff;
}
.btn-primary:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.binding-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
}
.binding-divider {
  height: 1px;
  background: var(--color-border);
  margin: 0 var(--spacing-md);
}
.binding-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-lg);
  flex-shrink: 0;
}
.binding-icon.campus {
  background: #06b6d41a;
  color: var(--color-secondary);
}
.binding-icon.qq {
  background: #12b7f51a;
  color: #12b7f5;
}
.binding-icon.phone {
  background: #10b9811a;
  color: var(--color-success);
}
.binding-icon svg {
  width: 20px;
  height: 20px;
}
.binding-info {
  flex: 1;
  min-width: 0;
}
.binding-title {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  margin-bottom: 2px;
}
.binding-desc {
  font-size: var(--text-xs);
  color: var(--color-success);
}
.binding-desc.unbound {
  color: var(--color-text-secondary);
}
.binding-detail {
  display: block;
  color: var(--color-text-secondary);
  margin-top: 2px;
}
.binding-btn {
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  background: var(--color-primary);
  color: #fff;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  flex-shrink: 0;
}
.binding-btn:hover {
  background: var(--color-primary-dark);
}
.binding-btn.unbind {
  background: transparent;
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
}
.binding-btn.unbind:hover {
  border-color: var(--color-error);
  color: var(--color-error);
  background: #ef44441a;
}
.binding-btn.update {
  background: var(--color-warning);
  color: #fff;
}
.binding-btn.update:hover {
  background: #d97706;
}
.binding-actions {
  display: flex;
  gap: var(--spacing-xs);
  flex-shrink: 0;
}
.binding-expired-hint {
  font-size: var(--text-xs);
  color: var(--color-warning);
  margin-top: 4px;
}
.action-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  width: 100%;
  padding: var(--spacing-md);
  background: transparent;
  border: none;
  color: var(--color-text);
  cursor: pointer;
  transition: background var(--transition-fast);
  text-align: left;
}
.action-item:hover {
  background: var(--color-bg);
}
.action-item:not(:last-child) {
  border-bottom: 1px solid var(--color-border);
}
.action-icon {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-border);
  border-radius: var(--radius-md);
  flex-shrink: 0;
}
.action-icon svg {
  width: 18px;
  height: 18px;
}
.action-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.action-title {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
}
.action-desc {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.action-arrow {
  width: 16px;
  height: 16px;
  color: var(--color-text-placeholder);
}
.bottom-spacer {
  height: calc(var(--spacing-lg) + env(safe-area-inset-bottom, 0px));
}
.modal-overlay {
  position: fixed;
  inset: 0;
  background: #00000080;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: var(--spacing-md);
}
.modal-content {
  background: var(--color-card);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  max-width: 320px;
  width: 100%;
  text-align: center;
  box-shadow: var(--shadow-xl);
}
.modal-title {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-sm);
}
.modal-message {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
}
.modal-actions {
  display: flex;
  gap: var(--spacing-sm);
}
.modal-btn {
  flex: 1;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.modal-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.modal-btn.cancel {
  background: var(--color-border);
  border: none;
  color: var(--color-text);
}
.modal-btn.cancel:hover:not(:disabled) {
  background: var(--color-text-placeholder);
}
.modal-btn.confirm {
  background: var(--color-error);
  border: none;
  color: #fff;
}
.modal-btn.confirm:hover:not(:disabled) {
  background: #dc2626;
}
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity var(--transition-normal);
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
.modal-scale-enter-active,
.modal-scale-leave-active {
  transition: all var(--transition-normal);
}
.modal-scale-enter-from,
.modal-scale-leave-to {
  opacity: 0;
  transform: scale(.9);
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .breadcrumb-wrapper {
    display: block;
  }
  .page-content {
    padding: var(--spacing-xl);
  }
  .content-container {
    max-width: 900px;
  }
  .section {
    margin-bottom: var(--spacing-xl);
  }
  .user-header {
    padding: var(--spacing-lg);
  }
  .user-nickname {
    font-size: var(--text-lg);
  }
  .info-row {
    padding: var(--spacing-md) var(--spacing-lg);
  }
  .binding-item,
  .action-item {
    padding: var(--spacing-lg);
  }
}
.drawer-overlay {
  position: fixed;
  inset: 0;
  background: #00000080;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1000;
}
.drawer-content {
  background: var(--color-card);
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  padding: var(--spacing-lg);
  padding-bottom: calc(var(--spacing-lg) + env(safe-area-inset-bottom, 0px));
  width: 100%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: var(--shadow-xl);
}
.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-lg);
}
.drawer-title {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: var(--color-text);
}
.drawer-close {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: var(--color-text-secondary);
  cursor: pointer;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}
.drawer-close:hover {
  background: var(--color-bg);
  color: var(--color-text);
}
.drawer-close svg {
  width: 20px;
  height: 20px;
}
.bind-error {
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-error-bg);
  color: var(--color-error);
  font-size: var(--text-sm);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-md);
}
.rebind-hint {
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-info-bg, rgba(59, 130, 246, .1));
  color: var(--color-info, #3b82f6);
  font-size: var(--text-sm);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-md);
  line-height: var(--leading-relaxed);
}
.bind-form {
  display: flex;
  flex-direction: column;
}
.bind-form-group {
  margin-bottom: var(--spacing-md);
}
.bind-form-label {
  display: block;
  margin-bottom: var(--spacing-xs);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text);
}
.bind-form-input {
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: var(--text-base);
  background: var(--color-bg);
  color: var(--color-text);
  transition: all var(--transition-fast);
}
.bind-form-input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-bg);
}
.bind-form-input:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.bind-form-input::placeholder {
  color: var(--color-text-placeholder);
}
.captcha-row {
  display: flex;
  gap: var(--spacing-sm);
}
.captcha-input {
  flex: 1;
}
.captcha-image {
  width: 120px;
  height: 42px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg);
  flex-shrink: 0;
}
.captcha-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.captcha-image.is-loading {
  cursor: wait;
}
.captcha-loading,
.captcha-placeholder {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.sms-code-row {
  display: flex;
  gap: var(--spacing-sm);
}
.sms-code-input {
  flex: 1;
}
.sms-send-btn {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-primary);
  background: var(--color-primary-bg);
  border: 1px solid var(--color-primary);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
  min-width: 100px;
}
.sms-send-btn:hover:not(:disabled) {
  background: var(--color-primary);
  color: #fff;
}
.sms-send-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
  background: var(--color-bg);
  border-color: var(--color-border);
  color: var(--color-text-secondary);
}
.bind-submit-btn {
  margin-top: var(--spacing-sm);
  padding: var(--spacing-md) var(--spacing-lg);
  background: var(--color-primary);
  color: #fff;
  border: none;
  border-radius: var(--radius-md);
  font-size: var(--text-base);
  font-weight: var(--font-medium);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.bind-submit-btn:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.bind-submit-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.password-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}
.password-input-wrapper .bind-form-input {
  padding-right: 44px;
}
.password-toggle {
  position: absolute;
  right: 8px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  border-radius: var(--radius-sm);
  color: var(--color-text-placeholder);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.password-toggle:hover {
  color: var(--color-text-secondary);
  background: var(--color-border);
}
.password-toggle svg {
  width: 18px;
  height: 18px;
}
.password-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-xl);
  gap: var(--spacing-sm);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
}
.loading-spinner.small {
  width: 24px;
  height: 24px;
  border-width: 2px;
}
.password-hint {
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-info-bg, rgba(59, 130, 246, .1));
  color: var(--color-info, #3b82f6);
  font-size: var(--text-sm);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-md);
  line-height: var(--leading-relaxed);
}
.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity var(--transition-normal);
}
.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
}
.drawer-slide-enter-active,
.drawer-slide-leave-active {
  transition: all var(--transition-normal);
}
.drawer-slide-enter-from,
.drawer-slide-leave-to {
  opacity: 0;
  transform: translateY(100%);
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .drawer-overlay {
    align-items: center;
  }
  .drawer-content {
    border-radius: var(--radius-xl);
    max-height: 80vh;
  }
}
.privacy-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-xl);
  gap: var(--spacing-sm);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
}
.privacy-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
}
.privacy-divider {
  height: 1px;
  background: var(--color-border);
  margin: 0 var(--spacing-md);
}
.privacy-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-border);
  border-radius: var(--radius-lg);
  flex-shrink: 0;
  color: var(--color-text-secondary);
}
.privacy-icon svg {
  width: 20px;
  height: 20px;
}
.privacy-info {
  flex: 1;
  min-width: 0;
}
.privacy-title {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  margin-bottom: 2px;
}
.privacy-desc {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  line-height: var(--leading-relaxed);
}
.toggle-switch {
  position: relative;
  width: 48px;
  height: 28px;
  background: var(--color-border);
  border: none;
  border-radius: 14px;
  cursor: pointer;
  transition: all var(--transition-fast);
  flex-shrink: 0;
}
.toggle-switch:hover:not(:disabled) {
  background: var(--color-text-placeholder);
}
.toggle-switch.active {
  background: var(--color-primary);
}
.toggle-switch.active:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.toggle-switch:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.toggle-switch.loading {
  opacity: .6;
}
.toggle-slider {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 22px;
  height: 22px;
  background: #fff;
  border-radius: 50%;
  transition: transform var(--transition-fast);
  box-shadow: 0 1px 3px #00000026;
}
.toggle-switch.active .toggle-slider {
  transform: translate(20px);
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .privacy-item {
    padding: var(--spacing-lg);
  }
}
</style>
