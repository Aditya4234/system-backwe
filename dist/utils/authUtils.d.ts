export declare const generateOTP: () => string;
export declare const generatePassword: (enrollmentNo: string) => string;
export declare const sendOTPEmail: (email: string, otp: string) => Promise<void>;
export declare const sendWelcomeEmail: (email: string, name: string, enrollmentNo: string) => Promise<void>;
//# sourceMappingURL=authUtils.d.ts.map