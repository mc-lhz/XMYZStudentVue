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

<style scoped src="@/styles/pages/ProfilePage.css"></style>
