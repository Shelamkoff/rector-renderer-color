/**
 * Create a read-only color-swatch renderer that shares the editor widget schema.
 * @returns {import('../renderer/runtimeTypes.js').InlineWidgetRenderer<{value:string}>}
 */
export function createColorSwatchRenderer(): import("@shelamkoff/rector-model/renderer/runtimeTypes.js").InlineWidgetRenderer<{
    value: string;
}>;
