export interface Response {
  isSuccess: boolean;
  value: any;
  failures: any[];
  htmlFormattedFailures: string;
  exception: any;
  hasException: boolean;
  internalFailure: any;
}
