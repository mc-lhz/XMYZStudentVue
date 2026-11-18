/*!
 * 模块：useDebateSocket（useDebateSocket-8JmRCem2.js）
 * 角色：站点内的功能模块，参与前端业务组装。
 * 来源：assets/useDebateSocket-8JmRCem2.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：本地模块 debate（站点内功能模块） */
import { debateRoundWsUrl } from "@/api/debate";
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { ref, watch, onBeforeUnmount } from "@/shared/runtime";
function transformData(input) {
  const parsedData = ref(null),
    isNumValue = ref(!1);
  let localValue = null,
    num = 1e3,
    setTimeoutResult = null,
    invertedFlag = !1;
  function transformData_2(input_2) {
    helperFn3(), invertedFlag = !1;
    try {
      localValue = new WebSocket(debateRoundWsUrl(input_2));
    } catch (value) {
      console.error("WS connect failed", value), calcValue(input_2);
      return;
    }
    localValue.onopen = () => {
      isNumValue.value = !0, num = 1e3;
    }, localValue.onmessage = input_3 => {
      try {
        parsedData.value = JSON.parse(input_3.data);
      } catch (value_2) {
        console.error("WS message parse failed", value_2);
      }
    }, localValue.onclose = () => {
      isNumValue.value = !1, invertedFlag || calcValue(input_2);
    }, localValue.onerror = () => {};
  }
  function calcValue(input_4) {
    setTimeoutResult && clearTimeout(setTimeoutResult), setTimeoutResult = setTimeout(() => transformData_2(input_4), num), num = Math.min(num * 2, 3e4);
  }
  function helperFn3() {
    if (setTimeoutResult && (clearTimeout(setTimeoutResult), setTimeoutResult = null), localValue) {
      invertedFlag = !0;
      try {
        localValue.close();
      } catch {}
      localValue = null;
    }
  }
  return watch(input, watchSource => {
    watchSource ? transformData_2(watchSource) : helperFn3();
  }, {
    immediate: !0
  }), onBeforeUnmount(() => {
    invertedFlag = !0, helperFn3();
  }), {
    result: parsedData,
    connected: isNumValue
  };
}
/* index 运行时导出（已语义化） */
export { transformData as createDebateSocket };