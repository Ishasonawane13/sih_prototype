declare module 'react-native-qrcode-svg' {
    import * as React from 'react';
    import { ViewStyle } from 'react-native';
    interface QRCodeProps {
        value: string;
        size?: number;
        color?: string;
        backgroundColor?: string;
        logo?: any;
        logoSize?: number;
        ecl?: 'L' | 'M' | 'Q' | 'H';
        style?: ViewStyle;
    }
    export default class QRCode extends React.Component<QRCodeProps> { }
}
