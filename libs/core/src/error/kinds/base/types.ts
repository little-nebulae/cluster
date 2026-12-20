export interface BaseErrorCore<TCode extends string> {
  code: TCode;
  message: string;
}
