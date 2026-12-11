export const colorWidgetSchema: Readonly<{
    currentVersion: number;
    createDefault(): {
        value: any;
    };
    decode(input: {
        dataVersion: number;
        data: unknown;
    }): {
        dataVersion: number;
        data: {
            value: any;
        };
    };
    mapRichText(data: {
        value: any;
    }, transform: (html: string, fieldKey: string) => string): {
        value: any;
    };
    encode(data: {
        value: any;
    }): {
        dataVersion: number;
        data: {
            value: any;
        };
    };
}>;
