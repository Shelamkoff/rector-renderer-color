/**
 * @param {{ copy?: string, copied?: string, copyFailed?: string }} [messages]
 * @returns {import('@shelamkoff/rector-model/renderer/runtimeTypes.js').InlineWidgetRenderer<{value:string}>}
 */
export function createColorSwatchRenderer({ copy, copied, copyFailed, }?: {
    copy?: string;
    copied?: string;
    copyFailed?: string;
}): import("@shelamkoff/rector-model/renderer/runtimeTypes.js").InlineWidgetRenderer<{
    value: string;
}>;
