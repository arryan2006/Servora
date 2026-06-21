import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  DesignSystem: undefined;
};

export type AppStackParamList = {
  Tabs: undefined;
  IncomingOffer: undefined;
  Navigate: undefined;
  StartJob: undefined;
  JobInProgress: undefined;
  CloseJob: undefined;
  RateCustomer: undefined;
  MyJobs: undefined;
  JobDetail: undefined;
  BankAccount: undefined;
  DocumentsKyc: undefined;
  KycPending: undefined;
  KycUpload: undefined;
  KycSubmitted: undefined;
  Wallet: undefined;
  Support: undefined;
};

export type AppScreenProps<T extends keyof AppStackParamList> = NativeStackScreenProps<AppStackParamList, T>;
export type AuthScreenProps<T extends keyof AuthStackParamList> = NativeStackScreenProps<AuthStackParamList, T>;
