
export interface TProfileMeasurement {
    fx: number;
    fy: number;
    width: number;
    height: number;
    marginLeft: number;
    marginTop: number;
    px: number;
    py: number
}

export interface TUpdateMeasurementPayload {
    type: string;
    key: KeyType;
    value: TProfileMeasurement
}

export interface TSelectedElement {
    elementType: 'image' | 'quote';
    index: number
}

export type KeyType = 'pic1View' | 'pic2View' | 'pic3View' | 'pic4View' | 'pic5View' | 'pic6View' |'quote1View' | 'quote2View' | 'quote3View';