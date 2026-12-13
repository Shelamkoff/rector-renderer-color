export const colorWidgetSchema: Readonly<{
    currentVersion: number;
    createDefault(): {
        value: string;
    };
    decode(input: {
        dataVersion: number;
        data: unknown;
    }): {
        dataVersion: number;
        data: {
            value: string;
        };
    };
    mapRichText(data: {
        value: string;
    }, transform: (html: string, fieldKey: string) => string): {
        value: string;
    };
    encode(data: {
        value: string;
    }): {
        dataVersion: number;
        data: {
            value: string;
        };
    };
}>;
