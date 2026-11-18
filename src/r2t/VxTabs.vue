import { withDirectives } from "@/shared/runtime";
<script setup>

const props = defineProps({
    options: {},
    modelValue: {}
});
const { modelValue, options } = props;

const val4 = defineEmits([
    "update:modelValue"
]);

const val5 = applyDirectives(()=>{
    const val1 = options.findIndex((val6)=>val6.value === modelValue);
    if (val1 < 0) {
        return 0;
    }
    return val1;
});
</script>

<template>
  <div class="vx-tabs" :style='{ "--vx-tabs-count": options.length, "--vx-tabs-index": val5 }'>
    <span class="vx-tabs-slider" />
    <button v-for="item in options" :key="item.value" type="button" class="vx-tab" :class='{ "vx-tab--active": item.value === modelValue }' @click='val4("update:modelValue", item.value)'>{{ item.label }}</button>
  </div>
</template>
